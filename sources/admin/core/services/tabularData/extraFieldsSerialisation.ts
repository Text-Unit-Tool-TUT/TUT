import { keyBy, mapValues, pick } from 'lodash';
import fs from 'node:fs';

import { DataSet, DataSetSpecifications } from '../../types';

const extraFieldSchemasByDataSetFilePath = './extraFields.json';

export function writeExtraFieldSchemaFile(dataSets: DataSet[]) {
  const extraFieldsSchemaByDataSet: Record<string, DataSetSpecifications> = mapValues(
    keyBy(dataSets, (d) => d.slug),
    (d) => pick(d, ['slug', 'extraFieldsSchema'])
  );
  fs.writeFileSync(
    extraFieldSchemasByDataSetFilePath,
    JSON.stringify(extraFieldsSchemaByDataSet, null, 2)
  );
}

export const readExtraFieldsSchemaFromFile = (): Record<string, DataSetSpecifications> => {
  let extraFieldsSchemaByDataSet: Record<string, DataSetSpecifications> = {};
  try {
    fs.statSync(extraFieldSchemasByDataSetFilePath);
    extraFieldsSchemaByDataSet = JSON.parse(
      fs.readFileSync(extraFieldSchemasByDataSetFilePath, 'utf-8')
    );
  } catch {
    //custom schema is empty, nothing to do
    return {};
  }
  return extraFieldsSchemaByDataSet;
};
