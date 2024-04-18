import { fromPairs, mapKeys, mapValues, omitBy } from 'lodash';
import { PostgresError } from 'postgres';
import XLSX from 'xlsx';

import { readOriginalFile } from '../../datasetModel/readOriginalFile';
import { MANDATORY_MODEL_FIELDS, MODEL_NAMES, ModelNames } from '../../datasetModel/specs';
import {
  DataSet,
  EXTRA_FIELD_TYPES_STR,
  ExtraFieldTypes,
  ImportErrors,
  ImportReport,
} from '../../types';
import { taskInSeries } from '../../utils/async';
import { Postgres } from '../db/Postgres';
import { writeExtraFieldSchemaFile } from '../extraFields/serialisation';
import { CollectionManager } from './Collection';
import { DocumentManager } from './Document';
import { MediaManager } from './Media';
import { SourceManager } from './Source';
import { TextUnitManager } from './TextUnit';

export class DatasetManager {
  /**
   * PG client
   */
  private postgres: Postgres;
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

  /**
   * Default constructor.
   */
  constructor() {
    this.postgres = Postgres.getInstance();
    this.collectionManager = new CollectionManager();
    this.documentManager = new DocumentManager();
    this.textunitManager = new TextUnitManager();
    this.sourceManager = new SourceManager();
    this.mediaManager = new MediaManager();
  }

  /**
   * Index the given dataset by :
   * - index the dataset in ES  & create related index in ES
   * NB: at next startup,  dataset tables are auto-created by keystone, and
   * a custom script is run to import the data and index them in ES
   */
  async createOrUpdate(id: string): Promise<void> {
    const dataset = await this.findById(id);

    // Create the index
    await this.collectionManager.indexAll(dataset.id);
    await this.documentManager.indexAll(dataset.id);
    await this.textunitManager.indexAll(dataset.id);
    await this.sourceManager.indexAll(dataset.id);
    await this.mediaManager.indexAll(dataset.id);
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
    // TextUnit has a many to many relationships to tags to handle multivalued fields
    // as those are data dependent on TextUnit we probably do not want a dedicated manager
    // thus we must delete those tables
    // putting custom sql queries here for now waiting for proper solution
    await this.postgres
      .sql`DROP TABLE IF EXISTS ${this.postgres.sql(`_${dataset.slug}_Tag_textUnits`)}`;
    await this.postgres.sql`DROP TABLE IF EXISTS  ${this.postgres.sql(`${dataset.slug}_Tag`)}`;
    await this.textunitManager.deleteAll(dataset);
    await this.documentManager.deleteAll(dataset);
    await this.collectionManager.deleteAll(dataset);
    // remove extraField specifications
    await writeExtraFieldSchemaFile();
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
   * Retrieve all datasets at once, no pagination.
   */
  async listAll(): Promise<DataSet[]> {
    // TODO: limit and pagination or stream
    const datasets = await this.postgres.sql<DataSet[]>`SELECT * from "DataSet"`;
    return datasets;
  }

  async updateExtraFieldSchema(id: string, extraFieldsSchema: DataSet['extraFieldsSchema']) {
    // casting as any because of type inference issue in postgres see https://github.com/porsager/postgres/issues/587 and https://github.com/porsager/postgres/pull/392
    const result = await this.postgres
      .sql`UPDATE "DataSet" SET "extraFieldsSchema"=${extraFieldsSchema as any} WHERE id = ${id}`; // eslint-disable-line  @typescript-eslint/no-explicit-any
    if (result.count === 0) throw new Error('Not found');
    //sync serialisation version
    writeExtraFieldSchemaFile();
    return result.count;
  }

  async updateStatus(id: string, status: DataSet['status']) {
    const result = await this.postgres
      .sql`UPDATE "DataSet" SET "status"=${status} WHERE id = ${id}`;
    if (result.count === 0) throw new Error('Not found');
    return result.count;
  }

  async generateExtraFieldsSchema(id: string): Promise<ImportReport | null> {
    const dataSet = await this.findById(id);
    if (dataSet) {
      const report: ImportReport = {
        headersErrors: [],
        extraFields: mapValues(MANDATORY_MODEL_FIELDS, () => ({})),
      };
      if (dataSet.originalData_filename) {
        const dataFileName = dataSet.originalData_filename;

        const data = readOriginalFile(dataFileName);

        if (data) {
          //TODO: move tabular data management in dedicated service
          // read and check headers
          MODEL_NAMES.forEach((model_name) => {
            //TODO: fuzzy match on sheetname (lower + nospace)
            if (!data.SheetNames.includes(model_name)) {
              report.headersErrors.push({
                dataFileName,
                model: model_name,
                message: `${model_name} is missing as a sheet in ${dataFileName}`,
              });
              return;
            } else {
              const sheet = data.Sheets[model_name];
              const rows = XLSX.utils.sheet_to_json<string[]>(sheet, { header: 1 });

              // check headers
              const headers = rows[0];
              const missingMandatoryFields = MANDATORY_MODEL_FIELDS[model_name].filter(
                (f) => !headers.includes(f)
              );
              const extraFields = headers.filter(
                (f) => !MANDATORY_MODEL_FIELDS[model_name].includes(f)
              );
              if (missingMandatoryFields.length > 0) {
                report.headersErrors.push({
                  dataFileName,
                  model: model_name,
                  fields: missingMandatoryFields,
                  message: `${missingMandatoryFields.join(', ')} mandatory fields are missing`,
                });
                return;
              }
              extraFields.forEach((ef) => {
                // parse extraField type
                const r = ef.match(/^(.*?):(.*?)(\[\])?$/);
                if (r) {
                  const [_, fieldname, fieldType, fieldIsMultiple] = r;
                  if (EXTRA_FIELD_TYPES_STR.includes(fieldType)) {
                    report.extraFields[model_name][fieldname] = {
                      type: fieldType as ExtraFieldTypes,
                      multiple: fieldIsMultiple === '[]' || undefined,
                    };
                  } else
                    report.headersErrors.push({
                      dataFileName,
                      model: model_name,
                      fields: [ef],
                      message: `Column name "${ef}" does not respect mandatory syntax 'field:type' or 'field:type[]' type must be one of ${EXTRA_FIELD_TYPES_STR}`,
                    });
                }
              });
            }
          });
        } else {
          throw new Error('unsupported original data file type');
        }

        // generate keystone data format
        if (report.headersErrors.length == 0) {
          //TODO: should we discard to modify an existing schema and demand a dataset reset first?
          //const existingExtraFields = { ...dataSet.extraFieldsSchema };

          // write the model into DB to update Keystone List config at next start-up
          await this.updateExtraFieldSchema(id, report.extraFields);

          // Flag the data set as ready for insert in DB
          await this.updateStatus(id, 'insert_todo');
        }
        await this.postgres
          .sql`UPDATE "DataSet" set ${this.postgres.sql({ importLog: report as any })} WHERE id=${id}`; // eslint-disable-line @typescript-eslint/no-explicit-any
        return report;
      } else {
        throw new Error(
          "This DataSet can't be imported as there are no original data file associated"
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
      const extraFields = dataSet.extraFieldsSchema;
      const data = readOriginalFile(dataSet.originalData_filename);
      const importErrors: ImportErrors[] = [];
      const importedRows = fromPairs(MODEL_NAMES.map((m) => [m, 0])) as Record<ModelNames, number>;
      if (data) {
        //TODO: tabular data management in dedicated service
        // loop on model
        // insertion strategy: leaf first to respect foreign key constraints
        await taskInSeries(
          MODEL_NAMES.map((modelName) => async (): Promise<void> => {
            console.log(`start ${modelName}`);
            const sheet = data.Sheets[modelName];
            const rows = XLSX.utils.sheet_to_json<Record<string, string | number | null>>(sheet);
            await taskInSeries(
              rows.map((row, rowIndex) => async () => {
                //todo handle format for CSV and multiple values for all format
                // todo handle foreign key with a connect https://www.prisma.io/docs/orm/prisma-client/queries/relation-queries#connect-a-single-record
                const dataToInsert = omitBy(
                  mapKeys(row, (_, key) => {
                    if (key) {
                      if (key in extraFields[modelName]) return key;
                      if (MANDATORY_MODEL_FIELDS[modelName].includes(key)) {
                        switch (key) {
                          case 'source_id':
                            return 'source';
                          case 'document_id':
                            return 'document';
                          case 'collection_id':
                            return 'collection';
                          case 'parent_id':
                            return 'parent';
                          case 'media_ids':
                            return 'medias';
                          default:
                            return key;
                        }
                      }
                    }
                    return 'OMIT';
                  }),
                  (_, k) => k === 'OMIT'
                );
                try {
                  //TODO: reuse a generic method fro table name
                  const tableName = `${dataSet.slug}_${modelName}`;

                  //TODO: batch insert
                  const result = await this.postgres
                    .sql`INSERT INTO ${this.postgres.sql(tableName)} ${this.postgres.sql(dataToInsert)}`;
                  if (result.count === 0) throw new Error('Not found');

                  // actually errors are not thrown but returned.. Anyway we will soon migrate to use the DB service instead
                  console.log(`inserted ${result.count}`);
                  importedRows[modelName] += 1;
                } catch (error) {
                  // error class 22 are Data Exception see https://www.postgresql.org/docs/current/errcodes-appendix.html
                  if (
                    error instanceof PostgresError &&
                    ['22', '23'].includes(error.code.slice(0, 2))
                  ) {
                    const impactedField = error.column_name;
                    importErrors.push({
                      dataFileName: dataSet.originalData_filename as string,
                      model: modelName,
                      line: rowIndex,
                      fields: impactedField !== undefined ? [impactedField] : undefined,
                      message: error.detail || error.message,
                    });
                  } else console.error(JSON.stringify(error, null, 2));
                }
              })
            );
          })
        );
        console.log('Import done');
        const importLog: ImportReport = {
          ...dataSet.importLog,
          dataErrors: importErrors,
          dataInserts: importedRows,
        };
        const newStatus: DataSet['status'] = 'ready';
        await this.postgres
          .sql`UPDATE "DataSet" SET ${this.postgres.sql({ importLog: importLog as any, status: newStatus })} WHERE id=${id}`; // eslint-disable-line @typescript-eslint/no-explicit-any
      } else {
        throw new Error(`dataSet ${dataSet.originalData_filename} can't be read`);
      }
    } else {
      throw new Error(`dataSet ${dataSet.slug} is not described in extraFields.json`);
    }
    return 0;
  }
}
