import { keys, values } from 'lodash';
import fs from 'node:fs';

import { ListSchemaConfig, list } from '@keystone-6/core';
import { relationship, text } from '@keystone-6/core/fields';

import { getIsDatasetAdmin } from './auth';
import { dataSetFields } from './datasetModel';
import { DataSetSpecifications } from './datasetModel/specs';

export const loadExtraFieldsSpec = () => {
  let dataSets: Record<string, DataSetSpecifications> = {};
  try {
    fs.statSync('./datasetModel/extraFields.json');
    dataSets = JSON.parse(fs.readFileSync('./datasetModel/extraFields.json', 'utf-8'));
  } catch {
    //custom schema is empty, nothing to do
    return {};
  }
  return dataSets;
};

export const dataSetsSchemas = (): ListSchemaConfig => {
  const dataSetsSchemas: ListSchemaConfig = {};
  const dataSets: Record<string, DataSetSpecifications> = loadExtraFieldsSpec();
  if (keys(dataSets).length === 0)
    //custom schema is empty, nothing to do
    return dataSetsSchemas;

  values(dataSets).forEach((dataset) => {
    // TextUnit
    const ListName = (list: string) => `${dataset.slug}_${list}`;
    dataSetsSchemas[ListName('TextUnit')] = list({
      access: getIsDatasetAdmin(dataset.slug),
      ui: {
        isHidden: (props) => !getIsDatasetAdmin(dataset.slug)(props),
      },
      fields: {
        label: text(),
        content: text({ validation: { isRequired: true } }),
        //TODO: media
        document: relationship({
          ref: `${ListName('Document')}.textUnits`,
        }),
        indexInDocument: text(),
        // TODO: source
        // TODO: parentID

        tags: relationship({
          ref: `${ListName('Tag')}.textUnits`,
          many: true,
          ui: {
            displayMode: 'cards',
            cardFields: ['name'],
            inlineEdit: { fields: ['name'] },
            linkToItem: true,
            inlineConnect: true,
            inlineCreate: { fields: ['name'] },
          },
        }),
        ...dataSetFields(dataset.models.TextUnit),
      },
    });
    // Tag
    dataSetsSchemas[ListName('Tag')] = list({
      access: getIsDatasetAdmin(dataset.slug),

      ui: {
        isHidden: (props) => !getIsDatasetAdmin(dataset.slug)(props),
      },
      fields: {
        name: text(),
        textUnits: relationship({ ref: `${ListName('TextUnit')}.tags`, many: true }),
      },
    });
    dataSetsSchemas[ListName('Document')] = list({
      access: getIsDatasetAdmin(dataset.slug),

      ui: {
        isHidden: (props) => !getIsDatasetAdmin(dataset.slug)(props),
      },
      fields: {
        label: text(),
        textUnits: relationship({ ref: `${ListName('TextUnit')}.document`, many: true }),
        ...dataSetFields(dataset.models.Document),
      },
    });
  });
  return dataSetsSchemas;
};
