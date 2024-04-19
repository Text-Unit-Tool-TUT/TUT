import { ListSchemaConfig, list } from '@keystone-6/core';
import { json, relationship, text } from '@keystone-6/core/fields';

import { keys, values } from 'lodash';
import { getIsDatasetAdmin, isServerAdmin } from './auth';
import { dataSetFields } from './datasetModel';
import { DocumentManager } from './services/data/Document';
import { TextUnitManager } from './services/data/TextUnit';
import { readExtraFieldsSchemaFromFile } from './services/extraFields/serialisation';

export const generateDataSetsSchemas = (): ListSchemaConfig => {
  const dataSetsSchemas: ListSchemaConfig = {};

  const extraFieldsSchemaByDataSet = readExtraFieldsSchemaFromFile();
  if (keys(extraFieldsSchemaByDataSet).length === 0)
    //custom schema is empty, nothing to do
    return dataSetsSchemas;

  values(extraFieldsSchemaByDataSet).forEach((dataSetExtraFieldsSchema) => {
    const ListName = (list: string) => `${dataSetExtraFieldsSchema.slug}_${list}`;
    // TODO: change this
    const datasetId = '1';

    // TextUnit
    // ~~~~~~~~
    const textUnitManager = new TextUnitManager();
    dataSetsSchemas[ListName('TextUnit')] = list({
      access: getIsDatasetAdmin(dataSetExtraFieldsSchema.slug),
      ui: {
        isHidden: (props) =>
          !isServerAdmin(props) && !getIsDatasetAdmin(dataSetExtraFieldsSchema.slug)(props),
      },
      fields: {
        label: text(),
        content: text({ validation: { isRequired: true } }),
        vector: json(),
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
        ...dataSetFields(dataSetExtraFieldsSchema.extraFieldsSchema?.TextUnit),
      },
      hooks: {
        beforeOperation: (params) => {
          if (params.operation === 'delete') {
            textUnitManager.delete(datasetId, params.item.id);
          }
        },
        afterOperation: (params) => {
          if (params.operation === 'update' || params.operation === 'create') {
            textUnitManager.index(datasetId, params.item.id);
          }
        },
      },
    });

    // Tag
    // ~~~
    dataSetsSchemas[ListName('Tag')] = list({
      access: getIsDatasetAdmin(dataSetExtraFieldsSchema.slug),

      ui: {
        isHidden: (props) => !getIsDatasetAdmin(dataSetExtraFieldsSchema.slug)(props),
      },
      fields: {
        name: text(),
        textUnits: relationship({ ref: `${ListName('TextUnit')}.tags`, many: true }),
      },
    });

    // Document
    // ~~~~~~~~
    const documentManager = new DocumentManager();
    dataSetsSchemas[ListName('Document')] = list({
      access: getIsDatasetAdmin(dataSetExtraFieldsSchema.slug),

      ui: {
        isHidden: (props) => !getIsDatasetAdmin(dataSetExtraFieldsSchema.slug)(props),
      },
      fields: {
        label: text(),
        textUnits: relationship({ ref: `${ListName('TextUnit')}.document`, many: true }),
        ...dataSetFields(dataSetExtraFieldsSchema.extraFieldsSchema?.Document),
      },
      hooks: {
        afterOperation: (params) => {
          switch (params.operation) {
            case 'delete':
              documentManager.delete(datasetId, params.originalItem.id);
              break;
            default:
              documentManager.index(datasetId, params.item.id);
              break;
          }
        },
      },
    });
  });

  return dataSetsSchemas;
};
