import { ListSchemaConfig, list } from '@keystone-6/core';
import { float, json, relationship, select, text } from '@keystone-6/core/fields';
import { keys, values } from 'lodash';

import { getIsDatasetAdmin, isServerAdmin } from './auth';
import { CollectionManager } from './services/data/Collection';
import { DocumentManager } from './services/data/Document';
import { MediaManager } from './services/data/Media';
import { SourceManager } from './services/data/Source';
import { TextUnitManager } from './services/data/TextUnit';
import { keystoneFields } from './services/tabularData/dataSetFields';
import { readExtraFieldsSchemaFromFile } from './services/tabularData/extraFieldsSerialisation';
import { ModelNameType } from './types';
import { readOnlyFieldUI } from './utils/ui';

export function generateDataSetsSchemas(): ListSchemaConfig {
  const dataSetsSchemas: ListSchemaConfig = {};

  const extraFieldsSchemaByDataSet = readExtraFieldsSchemaFromFile();
  if (keys(extraFieldsSchemaByDataSet).length === 0)
    //custom schema is empty, nothing to do
    return dataSetsSchemas;

  values(extraFieldsSchemaByDataSet).forEach((dataSetExtraFieldsSchema) => {
    const ListName = (list: ModelNameType) => `${dataSetExtraFieldsSchema.slug}_${list}`;

    const datasetSlug = dataSetExtraFieldsSchema.slug;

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
        content: text({ validation: { isRequired: true }, ui: { displayMode: 'textarea' } }),
        vector: json({
          ui: {
            ...readOnlyFieldUI,
          },
        }),
        embedding: json({
          ui: {
            ...readOnlyFieldUI,
          },
        }),
        cluster: text({
          ui: {
            ...readOnlyFieldUI,
          },
        }),
        clusterProbability: float({
          ui: {
            ...readOnlyFieldUI,
          },
        }),
        document: relationship({
          ref: `${ListName('Document')}.textUnits`,
        }),
        indexInDocument: text(),
        source: relationship({ ref: `${ListName('Source')}.textUnits` }),
        parent: relationship({ ref: ListName('TextUnit') }),
        medias: relationship({ ref: `${ListName('Media')}.textUnits`, many: true }),
        tags: json(),
        ...keystoneFields(dataSetExtraFieldsSchema.extraFieldsSchema?.TextUnit),
      },
      hooks: {
        beforeOperation: (params) => {
          if (params.operation === 'delete') {
            textUnitManager.delete(datasetSlug, params.item.id);
          }
        },
        afterOperation: (params) => {
          if (params.operation === 'update' || params.operation === 'create') {
            textUnitManager.index(datasetSlug, params.item.id);
          }
        },
      },
    });

    // Source
    // ~~~~~~~~
    const sourceManager = new SourceManager();
    dataSetsSchemas[ListName('Source')] = list({
      access: getIsDatasetAdmin(dataSetExtraFieldsSchema.slug),

      ui: {
        isHidden: (props) => !getIsDatasetAdmin(dataSetExtraFieldsSchema.slug)(props),
      },
      fields: {
        label: text(),
        textUnits: relationship({ ref: `${ListName('TextUnit')}.source`, many: true }),
        medias: relationship({ ref: `${ListName('Media')}.sources`, many: true }),
        ...keystoneFields(dataSetExtraFieldsSchema.extraFieldsSchema?.Source),
      },
      hooks: {
        afterOperation: (params) => {
          switch (params.operation) {
            case 'delete':
              sourceManager.delete(datasetSlug, params.originalItem.id);
              break;
            default:
              sourceManager.index(datasetSlug, params.item.id);
              break;
          }
        },
      },
    });

    // Tag
    // ~~~
    // dataSetsSchemas[ListName('Tag')] = list({
    //   access: getIsDatasetAdmin(dataSetExtraFieldsSchema.slug),

    //   ui: {
    //     isHidden: (props) => !getIsDatasetAdmin(dataSetExtraFieldsSchema.slug)(props),
    //   },
    //   fields: {
    //     name: text(),
    //     textUnits: relationship({ ref: `${ListName('TextUnit')}.tags`, many: true }),
    //   },
    // });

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
        collection: relationship({ ref: `${ListName('Collection')}.documents` }),
        medias: relationship({ ref: `${ListName('Media')}.documents`, many: true }),
        ...keystoneFields(dataSetExtraFieldsSchema.extraFieldsSchema?.Document),
      },
      hooks: {
        afterOperation: (params) => {
          switch (params.operation) {
            case 'delete':
              documentManager.delete(datasetSlug, params.originalItem.id);
              break;
            default:
              documentManager.index(datasetSlug, params.item.id);
              break;
          }
        },
      },
    });
    // Collection
    // ~~~~~~~~
    const collectionManager = new CollectionManager();
    dataSetsSchemas[ListName('Collection')] = list({
      access: getIsDatasetAdmin(dataSetExtraFieldsSchema.slug),

      ui: {
        isHidden: (props) => !getIsDatasetAdmin(dataSetExtraFieldsSchema.slug)(props),
      },
      fields: {
        label: text(),
        documents: relationship({ ref: `${ListName('Document')}.collection`, many: true }),
        medias: relationship({ ref: `${ListName('Media')}.collections`, many: true }),
        ...keystoneFields(dataSetExtraFieldsSchema.extraFieldsSchema?.Collection),
      },
      hooks: {
        afterOperation: (params) => {
          switch (params.operation) {
            case 'delete':
              collectionManager.delete(datasetSlug, params.originalItem.id);
              break;
            default:
              collectionManager.index(datasetSlug, params.item.id);
              break;
          }
        },
      },
    });
    // Medias
    // ~~~~~~~~
    const mediaManager = new MediaManager();
    dataSetsSchemas[ListName('Media')] = list({
      access: getIsDatasetAdmin(dataSetExtraFieldsSchema.slug),

      ui: {
        isHidden: (props) => !getIsDatasetAdmin(dataSetExtraFieldsSchema.slug)(props),
      },
      fields: {
        label: text(),
        alt: text(),
        // TODO: make filepath a keystone image
        // This would require to move the uploaded image into /datasetID folder in storage to make sure the file is deleted in cascade
        // This would also require to change the way we insert media in insertOriginalData.ts to respect keystone file storage (2-columns name-size)
        filepath: text(),
        type: select({
          options: [
            { value: 'image', label: 'image' },
            { value: 'video', label: 'video' },
            { value: 'audio', label: 'audio' },
          ],
        }),
        textUnits: relationship({ ref: `${ListName('TextUnit')}.medias`, many: true }),
        documents: relationship({ ref: `${ListName('Document')}.medias`, many: true }),
        collections: relationship({ ref: `${ListName('Collection')}.medias`, many: true }),
        sources: relationship({ ref: `${ListName('Source')}.medias`, many: true }),
        ...keystoneFields(dataSetExtraFieldsSchema.extraFieldsSchema?.Collection),
      },
      hooks: {
        afterOperation: (params) => {
          switch (params.operation) {
            case 'delete':
              mediaManager.delete(datasetSlug, params.originalItem.id);
              break;
            default:
              mediaManager.index(datasetSlug, params.item.id);
              break;
          }
        },
      },
    });
  });

  return dataSetsSchemas;
}
