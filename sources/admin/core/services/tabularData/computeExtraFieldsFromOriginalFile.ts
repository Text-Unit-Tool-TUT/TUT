import { mapValues } from 'lodash';

import {
  ImportReport,
  MANDATORY_MODEL_FIELDS,
  MODEL_NAMES,
  TEXTUNIT_FIELD_GENERATED,
} from '../../types';
import { castFieldKey } from './dataSetFields';
import { readOriginalFile } from './readOriginalFile';

export const computeExtraFieldsFromOriginalFile = async (dataFileName: string) => {
  const { data } = await readOriginalFile(dataFileName);

  if (data) {
    const report: ImportReport = {
      headersErrors: [],
      extraFields: mapValues(MANDATORY_MODEL_FIELDS, () => ({})),
    };
    //TODO: move tabular data management in dedicated service
    // read and check headers
    MODEL_NAMES.forEach((model_name) => {
      //TODO: fuzzy match on sheetname (lower + nospace)
      if (!data[model_name]) {
        report.headersErrors.push({
          dataFileName,
          model: model_name,
          message: `${model_name} is missing as a sheet in ${dataFileName}`,
        });
        return;
      } else {
        const sheet = data[model_name];
        if (sheet.length > 0) {
          // check headers
          const headers = Object.keys(sheet[0]);
          const missingMandatoryFields = MANDATORY_MODEL_FIELDS[model_name].filter(
            (f) => !headers.includes(f),
          );
          const extraFields = headers.filter(
            (f) =>
              !MANDATORY_MODEL_FIELDS[model_name].includes(f) &&
              !(
                model_name === 'TextUnit' &&
                (TEXTUNIT_FIELD_GENERATED.map((e) => e.exportName).includes(f) ||
                  TEXTUNIT_FIELD_GENERATED.map((e) => e.dbName).includes(f))
              ),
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
            // parse extraField
            try {
              const extraField = castFieldKey(ef, MANDATORY_MODEL_FIELDS[model_name]);
              report.extraFields[model_name][extraField.fieldName] = extraField.fieldType;
            } catch (error) {
              if (error instanceof Error)
                report.headersErrors.push({
                  dataFileName,
                  model: model_name,
                  fields: [ef],
                  message: error.message,
                });
            }
          });
        }
      }
    });
    return report;
  } else {
    throw new Error('unsupported original data file type');
  }
};
