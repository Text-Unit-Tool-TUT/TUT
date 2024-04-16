import type { Context } from '.keystone/types';
import { gql } from '@keystone-6/core/admin-ui/apollo';
import type { Request, Response } from 'express';
import fs from 'node:fs/promises';
import XLSX from 'xlsx';

import { keys, mapValues } from 'lodash';
import { readOriginalFile } from '../datasetModel/readOriginalFile';
import {
  DataSetSpecifications,
  EXTRA_FIELD_TYPES_STR,
  ExtraFieldTypes,
  FieldType,
  MANDATORY_MODEL_FIELDS,
  MODEL_NAMES,
  ModelNames,
} from '../datasetModel/specs';
import { DataSetToImportQuery, DataSetToImportQueryVariables } from '../types/gql/graphql';

export interface ImportErrors {
  dataFileName: string;
  line?: number;
  model: string;
  fields?: string[];
  message: string;
}
export interface ImportReport {
  extraFields: Record<ModelNames, Record<string, FieldType>>;
  errors: ImportErrors[];
}

export async function importOriginalData(req: Request, res: Response) {
  try {
    // This was added by the context middleware in ../keystone.ts
    const { context } = req as typeof req & { context: Context };
    const { dataSetId } = req.params;
    // check auth
    if (
      context.session.data.role === 'serverAdmin' ||
      (context.session.data.role === 'datasetAdmin' &&
        context.session.data.datasets.find((d) => d.id === dataSetId))
    ) {
      // Why not using the context instead of using the graphql API ?
      const data = await context.graphql.run<DataSetToImportQuery, DataSetToImportQueryVariables>({
        query: gql`
          query DataSetToImport($where: DataSetWhereUniqueInput!) {
            dataSet(where: $where) {
              originalData {
                filename
                url
              }
              name
              slug
              id
            }
          }
        `,
        variables: { where: { id: dataSetId } },
      });
      if (data && data.dataSet) {
        const report: ImportReport = {
          errors: [],
          extraFields: mapValues(MANDATORY_MODEL_FIELDS, () => ({})),
        };
        const { dataSet } = data;
        if (dataSet.originalData) {
          const dataFileName = dataSet.originalData.filename;

          const data = readOriginalFile(dataFileName);

          if (data) {
            // read and check headers
            MODEL_NAMES.forEach((model_name) => {
              console.debug(model_name);
              //TODO: fuzzy match on sheetname (lower + nospace)
              if (!data.SheetNames.includes(model_name)) {
                report.errors.push({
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
                  report.errors.push({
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
                      report.errors.push({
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
            res.status(500).send('unsupported original data file type');
          }

          // generate keystone data format
          if (report.errors.length == 0) {
            const extraFieldFilename = './core/datasetModel/extraFields.json';
            let existingExtraFields: Record<string, DataSetSpecifications> = {};
            try {
              await fs.stat(extraFieldFilename);
              existingExtraFields = JSON.parse(await fs.readFile(extraFieldFilename, 'utf-8'));
            } catch {}

            // TODO: remove that part which is a temporary patch to ease dev loop
            // reset column which needs to be dropped
            if (dataSet.slug && dataSet.slug in existingExtraFields) {
              const oldSchema = existingExtraFields[dataSet.slug];
              await Promise.all(
                keys(oldSchema.models).map((model) => {
                  return Promise.all(
                    keys(oldSchema.models[model as ModelNames])
                      .filter((k) => !(k in report.extraFields))
                      .map(async (fieldToRemove) => {
                        const listName = `${dataSet.slug}_${model}`;
                        //@ts-ignore
                        await context.prisma[listName].updateMany({
                          data: { [fieldToRemove]: undefined },
                        });
                      })
                  );
                })
              );
            }

            // write the model into JSON file to update Keystone List config at next start-up
            const newModel: DataSetSpecifications = {
              slug: dataSet.slug || 'impossible',
              models: report.extraFields,
            };
            await fs.writeFile(
              extraFieldFilename,
              JSON.stringify(
                { ...existingExtraFields, [dataSet.slug || dataSetId]: newModel },
                null,
                2
              )
            );

            // Flag the data set as ready for insert in DB
            await context.prisma.dataSet.update({
              where: { id: dataSet.id },
              data: { status: 'insert_todo' },
            });
          }

          res.json(report).end();
          if (report.errors.length === 0) {
            // insert data to be done after restart
            console.log('DataSet ready for insert, restart keystone');
            //kill itself to trigger a restart
            console.log('killing myself');
            process.exit();
          }
        } else {
          res
            .status(400)
            .send("This DataSet can't be imported as there are no original data file associated");
        }
      } else res.status(404).end();
    } else {
      res.status(401).send('This route requires admin rights on targeted dataSet').end();
    }
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
