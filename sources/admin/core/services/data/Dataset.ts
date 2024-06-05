import { rm } from 'fs/promises';
import { merge, omit } from 'lodash';

import { defaultIndexConfig } from '../../config/elastic-default-indices';
import {
  DataSet,
  DataSetEs,
  DataSetStatusEnum,
  ImportReport,
  ModelNameType,
  ProcessedDataTypes,
} from '../../types';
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
    console.log('ho');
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
      TextUnit: this.textunitManager,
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
  async index(slug: string, cascade = true): Promise<void> {
    const dataset = await this.findBySlug(slug);

    // Create the Dataset index if not already done
    await this.elastic.createIndex('dataset', merge(defaultIndexConfig, datasetESMappings));
    // index dataset object
    await this.elastic.indexDocument('dataset', this.getElasticPayload(dataset));
    // index all models
    if (cascade) {
      await this.collectionManager.indexAll(dataset.slug);
      await this.documentManager.indexAll(dataset.slug);
      await this.textunitManager.indexAll(dataset.slug);
      await this.sourceManager.indexAll(dataset.slug);
      await this.mediaManager.indexAll(dataset.slug);
    }
  }

  /**
   * getElasticPayload
   */
  private getElasticPayload(dataset: DataSet): DataSetEs {
    return omit(dataset, ['importLog', 'originalData_filename', 'originalData_filesize']);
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
    await this.elastic.deleteDocument('dataset', dataset.id);
    // remove extraField specifications
    await writeExtraFieldSchemaFile(await this.listAll());
    // remove umap files
    try {
      await rm(`${process.env.DATA_FOLDER}/file/${dataset.id}`, { force: true, recursive: true });
      await rm(`${process.env.DATA_FOLDER}/media/${dataset.id}`, { force: true, recursive: true });
    } catch (e) {
      console.warn(e);
      console.warn(`Umap files from dataset ${dataset.slug} could not be deleted`);
    }
  }
  /**
   * Reset the given dataSet:
   * - delete all ES and extra PG tables
   * - reset status to empty
   * - reset extraFields schema
   * - reset importLog
   */
  async reset(dataset: DataSet): Promise<void> {
    await this.updateExtraFieldSchema(dataset.id, null);
    await this.updateStatus(dataset.id, DataSetStatusEnum.Empty);
    await this.updateImportLog(dataset.id, null);
    await this.delete(dataset);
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
    // TODO: limit and pagination or stream
    const datasets = await this.postgres.sql<DataSet[]>`SELECT * from "DataSet"`;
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

  async updateStatus(id: string, status: DataSet['status']) {
    const result = await this.postgres
      .sql`UPDATE "DataSet" SET "status"=${status} WHERE id = ${id}`;
    if (result.count === 0) throw new Error('Not found');
    return result.count;
  }
  async updateImportLog(id: string, importLog: DataSet['importLog'] | null) {
    const result = await this.postgres
      .sql`UPDATE "DataSet" SET "importLog"=${importLog as any} WHERE id = ${id}`; // eslint-disable-line  @typescript-eslint/no-explicit-any
    if (result.count === 0) throw new Error('Not found');
    return result.count;
  }

  async generateExtraFieldsSchema(id: string): Promise<ImportReport | null> {
    const dataSet = await this.findById(id);
    if (dataSet) {
      if (dataSet.originalData_filename) {
        const dataFileName = dataSet.originalData_filename;

        const report = await computeExtraFieldsFromOriginalFile(dataFileName);

        // generate keystone data format
        if (report.headersErrors.length == 0) {
          //TODO: should we discard to modify an existing schema and demand a dataset reset first?
          //const existingExtraFields = { ...dataSet.extraFieldsSchema };

          // write the model into DB to update Keystone List config at next start-up
          await this.updateExtraFieldSchema(id, report.extraFields);

          // Flag the data set as ready for insert in DB
          await this.updateStatus(id, DataSetStatusEnum.DataChecked);
        }
        await this.postgres
          .sql`UPDATE "DataSet" set ${this.postgres.sql({ importLog: report as any })} WHERE id=${id}`; // eslint-disable-line @typescript-eslint/no-explicit-any
        return report;
      } else {
        throw new Error(
          "This DataSet can't be imported as there are no original data file associated",
        );
      }
    } else return null;
  }

  /**
   * Insert original data file
   */
  async insertOriginalData(id: string): Promise<number> {
    const dataSet = await this.findById(id);
    if (dataSet.originalData_filename !== null) {
      try {
        const { dataErrors, dataInserts } = await insertOriginalDataFile(
          dataSet.id,
          dataSet.extraFieldsSchema,
          dataSet.originalData_filename,
          // delegate data insertion to dataManagers
          (modelName: ModelNameType, dataToInsert: Record<string, ProcessedDataTypes>) => {
            return this.dataManagers[modelName].insertOne(dataSet.slug, dataToInsert);
          },
        );
        const importLog: ImportReport = {
          ...dataSet.importLog,
          dataErrors,
          dataInserts,
        };
        const newStatus: DataSet['status'] = DataSetStatusEnum.DataImported;
        await this.postgres
          .sql`UPDATE "DataSet" SET ${this.postgres.sql({ importLog: importLog as any, status: newStatus })} WHERE id=${id}`; // eslint-disable-line @typescript-eslint/no-explicit-any

        return 0;
      } catch (error) {
        console.error(error);
        console.error(`Could not import ${dataSet.originalData_filename} into ${dataSet.slug}`);
        return 1;
      }
    } else {
      console.error(`Can't insert: undefined original data filename into ${dataSet.slug}`);
      return 1;
    }
  }
}

const dataSetManager = new DatasetManager();
export default dataSetManager;
