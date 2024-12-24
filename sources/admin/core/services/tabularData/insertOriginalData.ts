import { Dictionary, fromPairs, isNil, toPairs } from 'lodash';
import postgres, { PostgresError } from 'postgres';

import {
  ExtraFieldSchema,
  ImportErrors,
  MANDATORY_MODEL_FIELDS,
  MODEL_NAMES,
  ModelNameType,
  ProcessedDataTypes,
  TEXTUNIT_FIELD_GENERATED,
} from '../../types';
import { taskInSeries } from '../../utils/async';
import { castFieldKey, castFieldValue } from './dataSetFields';
import { extractMediaFile, readOriginalFile } from './readOriginalFile';

function isNillOrEmpty(value: unknown): boolean {
  return isNil(value) || `${value}`.trim() === '';
}
export async function insertOriginalDataFile(
  datasetId: string,
  extraFields: ExtraFieldSchema,
  originalDataFileName: string,
  insertOne: (
    modelName: ModelNameType,
    dataRow: Dictionary<ProcessedDataTypes>,
  ) => Promise<postgres.RowList<postgres.Row[]>>,
  updateOne: (
    modelName: ModelNameType,
    id: string,
    dataToUpdate: Record<string, ProcessedDataTypes>,
  ) => Promise<postgres.RowList<postgres.Row[]>>,
  logProgress: (log: string) => Promise<void>,
) {
  const { data, directory } = await readOriginalFile(originalDataFileName);
  const importErrors: ImportErrors[] = [];
  const importedRows = fromPairs(MODEL_NAMES.map((m) => [m, 0])) as Record<ModelNameType, number>;
  if (data) {
    await taskInSeries(
      // For each model
      // --------------
      MODEL_NAMES.map((modelName) => async (): Promise<void> => {
        const sheet = data[modelName];
        logProgress(`Importing ${sheet.length} ${modelName}s ...`);

        // For each entity in the model
        // --------------
        // for model that has a parent_id field we track the link to import them at the end
        const parentIdsRel: Array<{
          source: string;
          target: string;
          documentId: string;
          line: number;
        }> = [];
        await taskInSeries(
          sheet.map((row, rowIndex) => async () => {
            // if row is empty, skip
            if (Object.keys(row).every((key) => isNillOrEmpty(row[key]))) return;

            // log the progress
            if (rowIndex % 100 === 0)
              logProgress(`Importing ${rowIndex} on ${sheet.length} ${modelName}s ...`);

            // insert the item
            const dataToInsert = fromPairs(
              toPairs(row)
                .map(([key, value]): [string, ProcessedDataTypes] | null => {
                  // mandatory fields
                  if (MANDATORY_MODEL_FIELDS[modelName].includes(key)) {
                    switch (key) {
                      case 'source_id':
                        return ['source', isNillOrEmpty(value) ? null : `${value}`];
                      case 'document_id':
                        return ['document', isNillOrEmpty(value) ? null : `${value}`];
                      case 'collection_id':
                        return ['collection', isNillOrEmpty(value) ? null : `${value}`];
                      case 'parent_id':
                        return ['parent', isNillOrEmpty(value) ? null : `${value}`];
                      case 'media_ids':
                        return [
                          'medias',
                          castFieldValue(value, {
                            type: 'text',
                            multiple: true,
                          }),
                        ];
                      case 'tags':
                        return [
                          'tags',
                          castFieldValue(value, {
                            type: 'text',
                            multiple: true,
                          }),
                        ];
                      case 'indexInDocument':
                        return [
                          'indexInDocument',
                          castFieldValue(
                            isNil(value) || `${value}`.trim() === '' ? rowIndex : value,
                            {
                              type: 'integer',
                              multiple: false,
                            },
                          ),
                        ];
                      default:
                        return [key, isNillOrEmpty(value) ? null : `${value}`];
                    }
                  }
                  const extraField = castFieldKey(key);

                  // Generated field (in case of importing an export)
                  // we omit them and warn the user
                  const generatedField = TEXTUNIT_FIELD_GENERATED.find(
                    (e) => e.dbName === extraField.fieldName,
                  );
                  if (generatedField) {
                    importErrors.push({
                      dataFileName: originalDataFileName as string,
                      model: modelName,
                      line: rowIndex,
                      fields: [key],
                      message: `Field "${generatedField.dbName}" has been ignored (technical field)`,
                    });
                    //replace by `[extraField.fieldName, castFieldValue(value, generatedField.field)]` if you want to import them
                    return null;
                  }

                  // extra fields
                  try {
                    if (extraField.fieldName in extraFields[modelName]) {
                      return [
                        extraField.fieldName,
                        castFieldValue(value, extraFields[modelName][extraField.fieldName]),
                      ];
                    }
                  } catch (error) {
                    if (error instanceof Error) {
                      importErrors.push({
                        dataFileName: originalDataFileName as string,
                        model: modelName,
                        line: rowIndex,
                        fields: [key],
                        message: error.message,
                      });
                    }
                    return null;
                  }

                  //unexpected key => omit
                  return null;
                })
                .filter((pair): pair is [string, ProcessedDataTypes] => !isNil(pair)),
            );

            try {
              // handle parent_id
              if (
                MANDATORY_MODEL_FIELDS[modelName].includes('parent_id') &&
                !isNil(dataToInsert['parent'])
              ) {
                parentIdsRel.push({
                  source: `${dataToInsert['id']}`,
                  target: `${dataToInsert['parent']}`,
                  documentId: `${dataToInsert['parent']}`,
                  line: rowIndex,
                });
                delete dataToInsert['parent'];
              }

              // insert media
              if (modelName === 'Media' && typeof dataToInsert['filepath'] === 'string') {
                const copyResult = await extractMediaFile(
                  directory,
                  datasetId,
                  dataToInsert['filepath'] + '',
                );
                if (!copyResult) {
                  importErrors.push({
                    dataFileName: originalDataFileName as string,
                    model: modelName,
                    line: rowIndex,
                    fields: ['filepath'],
                    message: `Can not find media file ${dataToInsert['filepath']} into original data archive`,
                  });
                  // don't insert
                  return;
                }
              }

              // insert data
              const result = await insertOne(modelName, dataToInsert);
              if (result.count === 0) throw new Error('Not found');

              importedRows[modelName] += 1;
            } catch (error) {
              // error class 22 are Data Exception see https://www.postgresql.org/docs/current/errcodes-appendix.html
              if (error instanceof PostgresError && ['22', '23'].includes(error.code.slice(0, 2))) {
                const impactedField = error.column_name;
                importErrors.push({
                  dataFileName: originalDataFileName as string,
                  model: modelName,
                  line: rowIndex,
                  fields: impactedField !== undefined ? [impactedField] : undefined,
                  message: error.detail || error.message,
                });
              } else console.error(JSON.stringify(error, null, 2));
            }
          }),
        );

        // import parent_id rels
        await taskInSeries(
          parentIdsRel.map((link) => {
            return async () => {
              try {
                await updateOne(modelName, link.source, { parent: link.target });
              } catch (e) {
                importErrors.push({
                  dataFileName: originalDataFileName as string,
                  model: modelName,
                  line: link.line,
                  fields: ['parent_id'],
                  message: 'parent is not in the same document',
                });
              }
            };
          }),
        );
      }),
    );
    return {
      dataErrors: importErrors,
      dataInserts: importedRows,
    };
  } else {
    throw new Error(`dataSet ${originalDataFileName} can't be read`);
  }
}
