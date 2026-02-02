import { cp, rm } from 'fs/promises';
import { isArray, isNil, isString, merge, omit } from 'lodash';
import xlsx from 'node-xlsx';
import os from 'os';
import path from 'path';

import { TaskType } from '../../components/datasetTasks/collection';
import { TaskStatusEnum } from '../../components/datasetTasks/type';
import { defaultIndexConfig } from '../../config/elastic-default-indices';
import {
  ColumnDef,
  DataSet,
  DataSetEs,
  ImportErrors,
  ImportReport,
  MANDATORY_MODEL_FIELDS,
  ModelNameType,
  ProcessedDataTypes,
  TEXTUNIT_FIELD_GENERATED,
} from '../../types';
import { taskInSeries } from '../../utils/async';
import { folderExists, saveBuffer, zipFolder } from '../../utils/filesystem';
import { ElasticSearch } from '../db/Elasticsearch';
import { Postgres } from '../db/Postgres';
import { computeExtraFieldsFromOriginalFile } from '../tabularData/computeExtraFieldsFromOriginalFile';
import { writeExtraFieldSchemaFile } from '../tabularData/extraFieldsSerialisation';
import { insertOriginalDataFile } from '../tabularData/insertOriginalData';
import AbstractDataManager from './AbstractDataManager';
import { CollectionManager } from './Collection';
import { DocumentManager } from './Document';
import { MediaManager } from './Media';
import { SourceManager } from './Source';
import { TextUnitManager } from './TextUnit';
import { datasetESMappings } from './elasticMappings';
import { mediaManyToManyTableNames } from './mediaManyToMany';

const DATASETS_INDEXNAME = 'tut_datasets';
export class DatasetManager {
  /**
   * PG client
   */
  private postgres: Postgres;
  /**
   * ES Client
   */
  protected elastic: ElasticSearch;
  /**
   * Data Manager for `collection`
   */
  private collectionManager: CollectionManager;
  /**
   * Data Manager for `document`
   */
  private documentManager: DocumentManager;
  /**
   * Data Manager for `textunit`
   */
  private textunitManager: TextUnitManager;
  /**
   * Data Manager for `source`
   */
  private sourceManager: SourceManager;
  /**
   * Data Manager for `media`
   */
  private mediaManager: MediaManager;

  private dataManagers: Record<ModelNameType, AbstractDataManager>;

  /**
   * Default constructor.
   */
  constructor() {
    this.postgres = Postgres.getInstance();
    this.elastic = ElasticSearch.getInstance();

    this.collectionManager = new CollectionManager();
    this.documentManager = new DocumentManager();
    this.textunitManager = new TextUnitManager();
    this.sourceManager = new SourceManager();
    this.mediaManager = new MediaManager();
    this.dataManagers = {
      Collection: this.collectionManager,
      Document: this.documentManager,
      TextUnit: this.textunitManager as AbstractDataManager,
      Source: this.sourceManager,
      Media: this.mediaManager,
    };
  }

  /**
   * Index the given dataset by :
   * - index the dataset in ES  & create related index in ES
   * NB: at next startup,  dataset tables are auto-created by keystone, and
   * a custom script is run to import the data and index them in ES
   */
  async index(slug: string, cascade = true): Promise<boolean> {
    const dataset = await this.findBySlug(slug);
    // handle task status
    try {
      await dataSetManager.updateTaskStatus(
        dataset.id,
        'taskIndexation',
        TaskStatusEnum.InProgress,
        'Update dataset index...',
      );

      // Create the Dataset index if not already done
      await this.elastic.createIndex(
        DATASETS_INDEXNAME,
        merge(defaultIndexConfig, datasetESMappings),
      );

      // index dataset object
      await dataSetManager.updateTaskStatus(
        dataset.id,
        'taskIndexation',
        TaskStatusEnum.InProgress,
        'Indexing datasets...',
      );
      await this.elastic.indexDocument(DATASETS_INDEXNAME, this.getElasticPayload(dataset));

      // index all models
      if (cascade) {
        // Collection
        await dataSetManager.updateTaskStatus(
          dataset.id,
          'taskIndexation',
          TaskStatusEnum.InProgress,
          'Indexing collections...',
        );
        await this.collectionManager.indexAll(dataset.slug);

        // Documents
        await dataSetManager.updateTaskStatus(
          dataset.id,
          'taskIndexation',
          TaskStatusEnum.InProgress,
          'Indexing documents...',
        );
        await this.documentManager.indexAll(dataset.slug, (msg: string) =>
          dataSetManager.updateTaskStatus(
            dataset.id,
            'taskIndexation',
            TaskStatusEnum.InProgress,
            msg,
          ),
        );

        // Text Unit
        await dataSetManager.updateTaskStatus(
          dataset.id,
          'taskIndexation',
          TaskStatusEnum.InProgress,
          'Indexing text units...',
        );
        await this.textunitManager.indexAll(dataset.slug, (msg: string) =>
          dataSetManager.updateTaskStatus(
            dataset.id,
            'taskIndexation',
            TaskStatusEnum.InProgress,
            msg,
          ),
        );

        // Source
        await dataSetManager.updateTaskStatus(
          dataset.id,
          'taskIndexation',
          TaskStatusEnum.InProgress,
          'Indexing sources...',
        );
        await this.sourceManager.indexAll(dataset.slug, (msg: string) =>
          dataSetManager.updateTaskStatus(
            dataset.id,
            'taskIndexation',
            TaskStatusEnum.InProgress,
            msg,
          ),
        );

        // Medias
        await dataSetManager.updateTaskStatus(
          dataset.id,
          'taskIndexation',
          TaskStatusEnum.InProgress,
          'Indexing medias...',
        );
        await this.mediaManager.indexAll(dataset.slug, (msg: string) =>
          dataSetManager.updateTaskStatus(
            dataset.id,
            'taskIndexation',
            TaskStatusEnum.InProgress,
            msg,
          ),
        );
      }

      await dataSetManager.updateTaskStatus(dataset.id, 'taskIndexation', TaskStatusEnum.Success);
      return true;
    } catch (e) {
      console.error(e);
      await dataSetManager.updateTaskStatus(
        dataset.id,
        'taskIndexation',
        TaskStatusEnum.Error,
        e instanceof Error ? e.message : e,
      );
      return false;
    }
  }

  /**
   * getElasticPayload
   */
  private getElasticPayload(dataset: DataSet): DataSetEs {
    return omit(dataset, [
      'taskLogs',
      'originalData_filename',
      'originalData_filesize',
      'taskReset',
      'taskCheckFormat',
      'taskDataImport',
      'taskEmbeddings',
      'taskReductionClustering',
      'taskIndexation',
    ]);
  }

  /**
   * Delete the given dataset.
   * - delete all ES index
   * - delete all data in PG
   */
  async delete(dataset: DataSet): Promise<void> {
    // Delete all (/!\ order is important)
    await this.mediaManager.deleteAll(dataset);
    await this.sourceManager.deleteAll(dataset);
    await this.collectionManager.deleteAll(dataset);
    await this.documentManager.deleteAll(dataset);
    await this.textunitManager.deleteAll(dataset);
    // Delete from dataset index
    await this.elastic.deleteDocument(DATASETS_INDEXNAME, dataset.id);
    // remove extraField specifications
    await writeExtraFieldSchemaFile(await this.listAll());
    // remove umap files
    try {
      await rm(`${process.env.DATA_FOLDER}/file/${dataset.id}`, { force: true, recursive: true });
      await rm(`${process.env.DATA_FOLDER}/media/${dataset.id}`, { force: true, recursive: true });
      await rm(`${process.env.DATA_FOLDER}/export/${dataset.id}`, { force: true, recursive: true });
    } catch (e) {
      console.warn(e);
      console.warn(`Umap files from dataset ${dataset.slug} could not be deleted`);
    }
  }

  async cleanEmbeddings(slug: string): Promise<void> {
    await this.textunitManager.cleanEmbeddings(slug);
  }

  /**
   * Reset the given dataSet:
   * - delete all ES and extra PG tables
   * - reset status to empty
   * - reset extraFields schema
   * - reset importLog
   */
  async reset(dataset: DataSet): Promise<void> {
    // handle task status
    try {
      await this.updateTaskStatus(
        dataset.id,
        'taskReset',
        TaskStatusEnum.InProgress,
        'Reset schema...',
      );
      await this.updateExtraFieldSchema(dataset.id, null);
      await this.updateTaskStatus(
        dataset.id,
        'taskReset',
        TaskStatusEnum.InProgress,
        'Remove data...',
      );
      await this.delete(dataset);
      await this.updateTaskStatus(
        dataset.id,
        'taskReset',
        TaskStatusEnum.InProgress,
        'Reset impacted tasks...',
      );
      await this.updateTaskStatus(dataset.id, 'taskCheckFormat', TaskStatusEnum.Unknown);
      await this.updateTaskStatus(dataset.id, 'taskDataImport', TaskStatusEnum.Unknown);
      await this.updateTaskStatus(dataset.id, 'taskEmbeddings', TaskStatusEnum.Unknown);
      await this.updateTaskStatus(dataset.id, 'taskReductionClustering', TaskStatusEnum.Unknown);
      await this.updateTaskStatus(dataset.id, 'taskIndexation', TaskStatusEnum.Unknown);
    } catch (e) {
      throw e;
    } finally {
      // for independant task like the reset one, default state is unknonwn
      await this.updateTaskStatus(dataset.id, 'taskReset', TaskStatusEnum.Unknown);
    }
  }
  /**
   * Retrieve a dataset by its ID.
   */
  async findById(id: string): Promise<DataSet> {
    const [dataset] = await this.postgres.sql<
      DataSet[]
    >`SELECT * from "DataSet" WHERE id = ${id} LIMIT 1`;
    if (!dataset) throw new Error('Not found');
    return dataset;
  }

  /**
   * Retrieve a dataset by its slug.
   */
  async findBySlug(slug: string): Promise<DataSet> {
    const [dataset] = await this.postgres.sql<
      DataSet[]
    >`SELECT * from "DataSet" WHERE slug = ${slug} LIMIT 1`;
    if (!dataset) throw new Error('Not found');
    return dataset;
  }

  /**
   * Retrieve all datasets at once, no pagination.
   */
  async listAll(): Promise<DataSet[]> {
    const datasets = await this.postgres.sql<DataSet[]>`
    SELECT 
    * 
    FROM 
    "DataSet"
    `;
    return datasets;
  }

  /**
   * Retrieve all public datasets at once, no pagination.
   */
  async listAllPublic(): Promise<DataSet[]> {
    const datasets = await this.postgres.sql<DataSet[]>`
    SELECT 
    * 
    FROM 
    "DataSet"
    WHERE "isPublic" = true`;
    return datasets;
  }

  async updateExtraFieldSchema(id: string, extraFieldsSchema: DataSet['extraFieldsSchema'] | null) {
    // casting as any because of type inference issue in postgres see https://github.com/porsager/postgres/issues/587 and https://github.com/porsager/postgres/pull/392
    const result = await this.postgres
      .sql`UPDATE "DataSet" SET "extraFieldsSchema"=${extraFieldsSchema as any} WHERE id = ${id}`; // eslint-disable-line  @typescript-eslint/no-explicit-any
    if (result.count === 0) throw new Error('Not found');
    //sync serialisation version
    writeExtraFieldSchemaFile(await this.listAll());
    return result.count;
  }

  /**
   * Update the status of a task in the database.
   * If you add some new logic, please check also the function `set_task_status` in `utils.py`
   *
   * @param id Dataset ID
   * @param task ID of the task
   * @param status Status of the task
   * @param data Data that will be stored. Must be the same as the one returns by the API
   */
  async updateTaskStatus(
    id: string,
    task: TaskType,
    status: TaskStatusEnum,
    data?: any,
  ): Promise<void> {
    // if futur status is "outdated" but current one is unknown, we do nothing (ie. keep unknown state)
    if (status === TaskStatusEnum.OutDated) {
      const [{ taskLogs }] = await this.postgres
        .sql<any>`SELECT "taskLogs" FROM "DataSet" WHERE id=${id} LIMIT 1`;
      if (taskLogs[task] === undefined || taskLogs[task].status === TaskStatusEnum.Unknown) return;
    }
    const entry = JSON.stringify({
      status,
      data: isString(data || '') ? data || '' : JSON.stringify(data || ''),
    });
    const result = await this.postgres.sql`
        UPDATE "DataSet" 
        SET 
          ${this.postgres.sql({ [task]: status })}, 
          "taskLogs" = jsonb_set("taskLogs", '{${this.postgres.sql(task)}}', to_jsonb(${entry}::text), true)
        WHERE id = ${id}`;
    if (result.count === 0) throw new Error('Not found');
  }

  async generateExtraFieldsSchema(id: string): Promise<ImportReport | null> {
    const dataSet = await this.findById(id);
    if (dataSet) {
      try {
        await this.updateTaskStatus(id, 'taskCheckFormat', TaskStatusEnum.InProgress);

        if (dataSet.originalData_filename) {
          const dataFileName = dataSet.originalData_filename;
          const report = await computeExtraFieldsFromOriginalFile(dataFileName);

          if (report.headersErrors.length !== 0) throw report;

          // Write the model into DB to update Keystone List config at next start-up
          await this.updateExtraFieldSchema(id, report.extraFields);
          // Write status in DB
          await this.updateTaskStatus(id, 'taskCheckFormat', TaskStatusEnum.Success, report);
          await this.updateTaskStatus(id, 'taskIndexation', TaskStatusEnum.OutDated);
          await this.updateTaskStatus(id, 'taskDataImport', TaskStatusEnum.OutDated);
          await this.updateTaskStatus(id, 'taskEmbeddings', TaskStatusEnum.OutDated);
          await this.updateTaskStatus(id, 'taskReductionClustering', TaskStatusEnum.OutDated);
          await this.updateTaskStatus(id, 'taskExport', TaskStatusEnum.OutDated);
          return report;
        } else {
          throw new Error(
            "This DataSet can't be imported as there are no original data file associated",
          );
        }
      } catch (e) {
        console.error(e);
        // Write status in DB
        await this.updateTaskStatus(
          id,
          'taskCheckFormat',
          TaskStatusEnum.Error,
          e instanceof Error ? e.message : e,
        );
        throw e;
      }
    } else return null;
  }

  /**
   * Insert original data file
   */
  async importData(
    id: string,
  ): Promise<{ errors: ImportErrors[]; summary: Record<string, number> }> {
    const dataset = await this.findById(id);
    if (!dataset) throw new Error('Dataset not found');
    try {
      if (dataset.originalData_filename !== null) {
        await this.updateTaskStatus(id, 'taskDataImport', TaskStatusEnum.InProgress);

        const { dataErrors, dataInserts } = await insertOriginalDataFile(
          dataset.id,
          dataset.extraFieldsSchema,
          dataset.originalData_filename,
          // delegate data insertion to dataManagers
          (modelName: ModelNameType, dataToInsert: Record<string, ProcessedDataTypes>) => {
            return this.dataManagers[modelName].insertOne(dataset.slug, dataToInsert);
          },
          // delegate data insertion to dataManagers
          async (
            modelName: ModelNameType,
            id: string,
            dataToUpdate: Record<string, ProcessedDataTypes>,
          ) => {
            // Do check for TU if parent is in the same document
            if (modelName === 'TextUnit' && 'parent' in dataToUpdate) {
              const isValid = await this.textunitManager.partOfSameDocument(dataset.slug, [
                id,
                `${dataToUpdate['parent']}`,
              ]);
              if (!isValid) throw new Error();
            }
            return this.dataManagers[modelName].updateOne(dataset.slug, id, dataToUpdate);
          },
          async (log: string) => {
            await this.updateTaskStatus(id, 'taskDataImport', TaskStatusEnum.InProgress, log);
          },
        );

        const nbInserted = Object.keys(dataInserts).reduce((acc, curr) => {
          acc += dataInserts[curr as ModelNameType];
          return acc;
        }, 0);
        const result = { errors: dataErrors, summary: dataInserts };

        // Invalidate related task
        if (nbInserted > 0) {
          await this.updateTaskStatus(id, 'taskEmbeddings', TaskStatusEnum.OutDated);
          await this.updateTaskStatus(id, 'taskReductionClustering', TaskStatusEnum.OutDated);
          await this.updateTaskStatus(id, 'taskIndexation', TaskStatusEnum.OutDated);
          await this.updateTaskStatus(id, 'taskExport', TaskStatusEnum.OutDated);
        }

        await this.updateTaskStatus(id, 'taskDataImport', TaskStatusEnum.Success, result);
        return result;
      } else {
        throw new Error(`Can't insert: undefined original data filename into ${dataset.slug}`);
      }
    } catch (error) {
      console.error(error);
      await this.updateTaskStatus(
        id,
        'taskDataImport',
        TaskStatusEnum.Error,
        error instanceof Error ? error.message : error,
      );
      throw error;
    }
  }

  async exportData(id: string): Promise<string> {
    const dataset = await this.findById(id);
    if (!dataset) throw new Error('Dataset not found');

    try {
      const exportDef: Array<{
        model: ModelNameType;
        columns: ColumnDef[];
        getData: (column: ColumnDef[]) => Promise<Array<Record<string, unknown>>>;
      }> = [
        {
          model: 'TextUnit',
          columns: [
            ...MANDATORY_MODEL_FIELDS.TextUnit.map((field) => ({
              dbName: field.endsWith('_id') ? field.replace(/_id?$/, '') : field,
              exportName: field,
            })),
            ...Object.keys(dataset.extraFieldsSchema.TextUnit).map((extraField) => {
              const extraFieldDef = dataset.extraFieldsSchema.TextUnit[extraField];
              return {
                dbName: extraField,
                exportName: `${extraField}:${extraFieldDef.type}${extraFieldDef.multiple === true ? '[]' : ''}`,
              };
            }),
            // When RAG feature is enabled, vector column is too huge for excel cell size,
            // so we filter it
            ...TEXTUNIT_FIELD_GENERATED.filter((f) =>
              dataset.ragFeature ? f.dbName !== 'vector' : true,
            ),
          ],
          getData: async (columns) => {
            const many2many = mediaManyToManyTableNames['TextUnit'];
            const data = await this.postgres.sql<any>`
            SELECT 
              ${this.postgres.sql(columns.filter((f) => f.dbName !== 'media_ids').map((t) => `t.${t.dbName}`))},
              array_agg(_media."A") AS media_ids
            FROM 
              ${this.textunitManager.getPgName(dataset.slug)} t
              LEFT JOIN ${this.postgres.sql(many2many.getTableName(dataset.slug))} _media ON _media."B" = t.id
            GROUP BY t.id`;
            return data;
          },
        },
        {
          model: 'Document',
          columns: [
            ...MANDATORY_MODEL_FIELDS.Document.map((field) => ({
              dbName: field.endsWith('_id') ? field.replace(/_id?$/, '') : field,
              exportName: field,
            })),
            ...Object.keys(dataset.extraFieldsSchema.Document).map((extraField) => {
              const extraFieldDef = dataset.extraFieldsSchema.Document[extraField];
              return {
                dbName: extraField,
                exportName: `${extraField}:${extraFieldDef.type}${extraFieldDef.multiple === true ? '[]' : ''}`,
              };
            }),
          ],
          getData: async (columns) => {
            const many2many = mediaManyToManyTableNames['Document'];
            const data = await this.postgres.sql<any>`
            SELECT 
              ${this.postgres.sql(columns.filter((f) => f.dbName !== 'media_ids').map((t) => `t.${t.dbName}`))},
              array_agg(_media."B") AS media_ids
            FROM 
              ${this.documentManager.getPgName(dataset.slug)} t
              LEFT JOIN ${this.postgres.sql(many2many.getTableName(dataset.slug))} _media ON _media."A" = t.id
            GROUP BY t.id`;
            return data;
          },
        },
        {
          model: 'Collection',
          columns: [
            ...MANDATORY_MODEL_FIELDS.Collection.map((field) => ({
              dbName: field.endsWith('_id') ? field.replace(/_id?$/, '') : field,
              exportName: field,
            })),
            ...Object.keys(dataset.extraFieldsSchema.Collection).map((extraField) => {
              const extraFieldDef = dataset.extraFieldsSchema.Collection[extraField];
              return {
                dbName: extraField,
                exportName: `${extraField}:${extraFieldDef.type}${extraFieldDef.multiple === true ? '[]' : ''}`,
              };
            }),
          ],
          getData: async (columns) => {
            const many2many = mediaManyToManyTableNames['Collection'];
            const data = await this.postgres.sql<any>`
            SELECT 
              ${this.postgres.sql(columns.filter((f) => f.dbName !== 'media_ids').map((t) => `t.${t.dbName}`))},
              array_agg(_media."B") AS media_ids
            FROM 
              ${this.collectionManager.getPgName(dataset.slug)} as t
              LEFT JOIN ${this.postgres.sql(many2many.getTableName(dataset.slug))} _media ON _media."A" = t.id
            GROUP BY t.id`;
            return data;
          },
        },
        {
          model: 'Source',
          columns: [
            ...MANDATORY_MODEL_FIELDS.Source.map((field) => ({
              dbName: field.endsWith('_id') ? field.replace(/_id?$/, '') : field,
              exportName: field,
            })),
            ...Object.keys(dataset.extraFieldsSchema.Source).map((extraField) => {
              const extraFieldDef = dataset.extraFieldsSchema.Source[extraField];
              return {
                dbName: extraField,
                exportName: `${extraField}:${extraFieldDef.type}${extraFieldDef.multiple === true ? '[]' : ''}`,
              };
            }),
          ],
          getData: async (columns) => {
            const many2many = mediaManyToManyTableNames['Source'];
            const data = await this.postgres.sql<any>`
            SELECT 
              ${this.postgres.sql(columns.filter((f) => f.dbName !== 'media_ids').map((t) => `t.${t.dbName}`))},
              array_agg(_media."A") AS media_ids
            FROM 
              ${this.sourceManager.getPgName(dataset.slug)} as t
              LEFT JOIN ${this.postgres.sql(many2many.getTableName(dataset.slug))} _media ON _media."B" = t.id
            GROUP BY t.id`;
            return data;
          },
        },
        {
          model: 'Media',
          columns: [
            ...MANDATORY_MODEL_FIELDS.Media.map((field) => ({
              dbName: field.endsWith('_id') ? field.replace(/_id?$/, '') : field,
              exportName: field,
            })),
            ...Object.keys(dataset.extraFieldsSchema.Media).map((extraField) => {
              const extraFieldDef = dataset.extraFieldsSchema.Media[extraField];
              return {
                dbName: extraField,
                exportName: `${extraField}:${extraFieldDef.type}${extraFieldDef.multiple === true ? '[]' : ''}`,
              };
            }),
          ],
          getData: async (columns) => {
            const data = await this.postgres.sql<any>`
            SELECT 
              ${this.postgres.sql(columns.map((f) => f.dbName))}
            FROM 
              ${this.mediaManager.getPgName(dataset.slug)} as t
            GROUP BY t.id`;
            return data;
          },
        },
      ];

      console.log('****************************', JSON.stringify(exportDef, null, 2));
      const excelData = await taskInSeries(
        exportDef.map((def) => {
          return async () => {
            await this.updateTaskStatus(
              id,
              'taskExport',
              TaskStatusEnum.InProgress,
              `Retrieving ${def.model}...`,
            );
            const data = await def.getData(def.columns);
            const header = def.columns.map((field) => field.exportName);
            return {
              name: def.model,
              data: [
                header,
                ...data.map((row) =>
                  def.columns.map((field) => {
                    const value = row[field.dbName];
                    if (isNil(value)) return undefined;

                    if (field.exportName.endsWith(':json')) {
                      return `${JSON.stringify(value)}`;
                    }
                    if (field.exportName === 'media_ids') {
                      return `${(value as string[]).filter((e) => e !== 'NULL').join('|')}`;
                    }

                    if (
                      field.exportName.endsWith(':date') ||
                      field.exportName.endsWith(':datetime')
                    ) {
                      const date = new Date(`${value}`);
                      return `${date.toISOString()}`;
                    }

                    // TODO: multi value fields ?
                    return `${isArray(value) ? (value as string[]).join('|') : value}`;
                  }),
                ),
              ],
              options: {},
            };
          };
        }),
      );
      await this.updateTaskStatus(
        id,
        'taskExport',
        TaskStatusEnum.InProgress,
        `Generating excel file...`,
      );
      const dirPath = path.join(os.tmpdir(), `tut-${dataset.id}`);
      await saveBuffer(xlsx.build(excelData), `${dirPath}/data.xlsx`);

      // Copy medias
      const mediaPath = `${process.env.DATA_FOLDER || './data'}/media/${dataset.id}`;
      const fodlerExist = await folderExists(mediaPath);
      if (fodlerExist) {
        await this.updateTaskStatus(
          id,
          'taskExport',
          TaskStatusEnum.InProgress,
          `Copying medias...`,
        );
        await cp(mediaPath, `${dirPath}/medias`, { recursive: true });
      }

      // Make a zip
      await this.updateTaskStatus(
        id,
        'taskExport',
        TaskStatusEnum.InProgress,
        `Creating the archive...`,
      );
      const zipFilePath = `${process.env.DATA_FOLDER || './data'}/export/${id}/${dataset.slug}.zip`;
      await zipFolder(dirPath, zipFilePath);
      await rm(dirPath, { force: true, recursive: true });

      await this.updateTaskStatus(id, 'taskExport', TaskStatusEnum.Success, {
        file: `/data/export/${id}/${dataset.slug}.zip`,
      });

      return zipFilePath;
    } catch (e) {
      console.error(e);
      await this.updateTaskStatus(
        id,
        'taskExport',
        TaskStatusEnum.Error,
        e instanceof Error ? e.message : e,
      );
      throw e;
    }
  }
}

const dataSetManager = new DatasetManager();
export default dataSetManager;
