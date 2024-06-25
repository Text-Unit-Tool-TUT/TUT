import { Dictionary, fromPairs, isNil, toPairs } from 'lodash';
import postgres, { PostgresError } from 'postgres';
import XLSX from 'xlsx';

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

export async function insertOriginalDataFile(
  datasetId: string,
  extraFields: ExtraFieldSchema,
  originalDataFileName: string,
  insertOne: (
    modelName: ModelNameType,
    dataRow: Dictionary<ProcessedDataTypes>,
  ) => Promise<postgres.RowList<postgres.Row[]>>,
) {
  const { data, directory } = await readOriginalFile(originalDataFileName);
  const importErrors: ImportErrors[] = [];
  const importedRows = fromPairs(MODEL_NAMES.map((m) => [m, 0])) as Record<ModelNameType, number>;
  if (data) {
    //TODO: tabular data management in dedicated service
    // loop on model
    // insertion strategy: leaf first to respect foreign key constraints
    await taskInSeries(
      MODEL_NAMES.map((modelName) => async (): Promise<void> => {
        const sheet = data[modelName];
        await taskInSeries(
          sheet.map((row, rowIndex) => async () => {
            const dataToInsert = fromPairs(
              toPairs(row)
                .map(([key, value]): [string, ProcessedDataTypes] | null => {
                  // mandatory fields
                  if (MANDATORY_MODEL_FIELDS[modelName].includes(key)) {
                    switch (key) {
                      case 'source_id':
                        return ['source', isNil(value) ? null : `${value}`];
                      case 'document_id':
                        return ['document', isNil(value) ? null : `${value}`];
                      case 'collection_id':
                        return ['collection', isNil(value) ? null : `${value}`];
                      case 'parent_id':
                        return ['parent', isNil(value) ? null : `${value}`];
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
                      default:
                        return [key, isNil(value) ? null : `${value}`];
                    }
                  }
                  const extraField = castFieldKey(key);

                  // Generated field (in case of importing an import)
                  // we omit them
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
                    return null; //[extraField.fieldName, castFieldValue(value, generatedField.field)];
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
                .filter((pair): pair is [string, ProcessedDataTypes] => pair !== null),
            );
            try {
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
      }),
    );
    console.log('Import done');
    return {
      dataErrors: importErrors,
      dataInserts: importedRows,
    };
  } else {
    throw new Error(`dataSet ${originalDataFileName} can't be read`);
  }
}
