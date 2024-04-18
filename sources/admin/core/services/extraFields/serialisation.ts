import { keyBy, mapValues, pick } from 'lodash';
import fs from 'node:fs';

import { DataSetSpecifications } from '../../types';
import { DatasetManager } from '../data/Dataset';

const extraFieldSchemasByDataSetFilePath = './core/datasetModel/extraFields.json';

export async function writeExtraFieldSchemaFile() {
  const datasetManager = new DatasetManager();
  const dataSets = await datasetManager.listAll();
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
