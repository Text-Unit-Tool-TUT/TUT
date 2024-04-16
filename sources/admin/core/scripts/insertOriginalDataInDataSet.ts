import { keys, mapKeys, omitBy } from 'lodash';
import { Prisma } from '@prisma/client';
import XLSX from 'xlsx';

import type { Context } from '.keystone/types';
import { readOriginalFile } from '../datasetModel/readOriginalFile';
import { MANDATORY_MODEL_FIELDS, MODEL_NAMES } from '../datasetModel/specs';
import { loadExtraFieldsSpec } from '../schema.dataset';
import { taskInSeries } from '../utils/async';

interface DataSetPrisma {
  id: string;
  slug: string;
  originalData_filename: string | null;
}

export const insertOriginalDataInDataSet = async (context: Context, dataSet: DataSetPrisma) => {
  const extraFieldsSpec = loadExtraFieldsSpec();
  if (dataSet.originalData_filename) {
    const extraFields = extraFieldsSpec[dataSet.slug].models;
    const data = readOriginalFile(dataSet.originalData_filename);

    if (data) {
      // loop on model
      // insertion strategy: leaf first to respect foreign key constraints
      taskInSeries(
        MODEL_NAMES.map((modelName) => async () => {
          const sheet = data.Sheets[modelName];
          const rows = XLSX.utils.sheet_to_json<Record<string, string | number | null>>(sheet);
          await taskInSeries(
            rows.map((row) => async () => {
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
                const tableName = `${dataSet.slug}_${modelName}`;
                const fields = keys(dataToInsert);
                const valuesJoin = Prisma.join(fields.map((f) => dataToInsert[f]));
                //TODO try catch and report
                const result = await context.prisma.$executeRawUnsafe(
                  `INSERT INTO "${tableName}" ("${fields.join('", "')}") VALUES 
                  (${valuesJoin.text})`,
                  ...valuesJoin.values
                );
                console.debug(`inserted ${result} rows`);
              } catch (error) {
                console.error(error);
              }
            })
          );
        })
      );
    } else {
      throw new Error(`dataSet ${dataSet.originalData_filename} can't be read`);
    }
  } else {
    throw new Error(`dataSet ${dataSet.slug} is not described in extraFields.json`);
  }
};
