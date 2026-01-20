import { mergeSchemas } from '@graphql-tools/schema';
import { group, list } from '@keystone-6/core';
import { allowAll } from '@keystone-6/core/access';
import {
  checkbox,
  file,
  float,
  integer,
  json,
  password,
  relationship,
  select,
  text,
  timestamp,
} from '@keystone-6/core/fields';
import { document } from '@keystone-6/fields-document';
import { type GraphQLSchema } from 'graphql';
import GraphQLJSON from 'graphql-type-json';
import { omit, toPairs } from 'lodash';

import { isAnyAdmin, isServerAdmin } from './core/auth';
import { getDatasetTasksFields } from './core/components/datasetTasks/utils';
import { config } from './core/config';
import { generateDataSetsSchemas } from './core/schema.dataset';
import dataSetManager from './core/services/data/Dataset';
import { DataSet, DataSetInSession } from './core/types';
import { rename, saveJson } from './core/utils/filesystem';
import { scheduleRestart } from './core/utils/restart';
import { slugify } from './core/utils/slugs';
import { readOnlyFieldUI } from './core/utils/ui';
import type { Lists } from '.keystone/types';

let embeddingsModels: string[] = [];
embeddingsModels = require('./core/services/embeddings/models.json');
let umapMetrics: { label: string; value: string }[] = [];
umapMetrics = require('./core/services/embeddings/umap_metrics.json');

export const lists: Lists = {
  Content: list({
    access: isServerAdmin,
    isSingleton: true,
    fields: {
      welcome: document({ formatting: true }),
      about: document({ formatting: true }),
    },
    hooks: {
      afterOperation: async ({ item }) => {
        await Promise.all(
          toPairs(omit(item, ['id'])).map(([key, value]) => {
            saveJson(value, `${process.env.DATA_FOLDER}/content/${key}.json`);
          }),
        );
      },
    },
  }),
  User: list({
    access: {
      operation: {
        create: isServerAdmin,
        query: allowAll,
        delete: isServerAdmin,
        update: isServerAdmin,
      },
    },
    fields: {
      name: text({ validation: { isRequired: true }, isIndexed: 'unique' }),
      email: text({
        validation: { isRequired: true },
        isIndexed: 'unique',
      }),
      password: password({ validation: { isRequired: true } }),
      role: select({
        validation: { isRequired: true },
        options: [
          { value: 'serverAdmin', label: 'server admin' },
          { value: 'datasetAdmin', label: 'dataset admin' },
          { value: 'editor', label: 'dataset editor' },
          { value: 'reader', label: 'dataset reader' },
        ],
        access: {
          update: isServerAdmin,
        },
      }),
      datasets: relationship({
        ref: 'DataSet.users',
        many: true,
        access: {
          update: isServerAdmin,
        },
      }),
      createdAt: timestamp({
        defaultValue: { kind: 'now' },
      }),
    },
  }),
  DataSet: list({
    access: {
      operation: {
        create: isServerAdmin,
        query: isAnyAdmin,
        delete: isServerAdmin,
        update: isAnyAdmin,
      },
      filter: {
        query: (props) => {
          return isServerAdmin(props)
            ? true
            : { slug: { in: props.session.data.datasets.map((d: DataSetInSession) => d.slug) } };
        },
        update: (props) => {
          return isServerAdmin(props)
            ? true
            : { slug: { in: props.session.data.datasets.map((d: DataSetInSession) => d.slug) } };
        },
      },
    },
    fields: {
      name: text({ validation: { isRequired: true }, isIndexed: 'unique' }),
      slug: text({
        ui: {
          ...readOnlyFieldUI,
        },
        //validation: { isRequired: true },
        isIndexed: 'unique',
        hooks: {
          resolveInput: async ({ resolvedData, fieldKey, operation }) => {
            // create slug on dataSet creation
            // if we would want to let the user change the slug after creation we must adapt hooks to reset the dataset
            if (operation === 'create' && resolvedData.name) {
              const slug = slugify(resolvedData.name);
              return slug;
            }
            return resolvedData[fieldKey];
          },
        },
      }),
      isPublic: checkbox({
        defaultValue: false,
        ui: {
          createView: { fieldMode: config.onlyPrivateDatasets ? 'hidden' : 'edit' },
          itemView: { fieldMode: config.onlyPrivateDatasets ? 'hidden' : 'edit' },
        },
        hooks: {
          resolveInput: async ({ resolvedData, fieldKey }) => {
            if (config.onlyPrivateDatasets) {
              return false;
            }
            return resolvedData[fieldKey];
          },
        },
      }),
      originalData: file({ storage: 'originalData' }),
      ...getDatasetTasksFields(),
      extraFieldsSchema: json({
        ui: {
          ...readOnlyFieldUI,
        },
      }),
      ...group({
        label: 'Data model labels',
        description:
          'Customize the data model labels to explicit how this dataset will use the generic concepts.',
        fields: {
          textUnitLabel: text({
            defaultValue: 'Text unit',
            validation: { isRequired: true },
          }),
          textUnitLabelPlural: text({
            defaultValue: 'Text units',
            validation: { isRequired: true },
          }),
          documentLabel: text({
            defaultValue: 'Document',
            validation: { isRequired: true },
          }),
          documentLabelPlural: text({
            defaultValue: 'Documents',
            validation: { isRequired: true },
          }),
          sourceLabel: text({
            defaultValue: 'Source',
            validation: { isRequired: true },
          }),
          sourceLabelPlural: text({
            defaultValue: 'Sources',
            validation: { isRequired: true },
          }),
          collectionLabel: text({
            defaultValue: 'Collection',
            validation: { isRequired: true },
          }),
          collectionLabelPlural: text({
            defaultValue: 'Collections',
            validation: { isRequired: true },
          }),
        },
      }),
      ...group({
        label: 'Embeddings Settings',
        description:
          'Tune the way this dataset will be analyzed through embeddings method. See https://umap-learn.readthedocs.io/en/latest/parameters.html for Umap and https://hdbscan.readthedocs.io/en/latest/parameter_selection.html for HDBSCAN',
        fields: {
          ragFeature: checkbox({
            label: 'Enable RAG feature',
            ui: {
              description:
                'By using the RAG feature, you can ask questions about the dataset to a chatbot.',
              createView: { fieldMode: config.enabledRagFeature ? 'edit' : 'hidden' },
              itemView: { fieldMode: config.enabledRagFeature ? 'edit' : 'hidden' },
            },
            defaultValue: false,
          }),
          embeddingsModel: select({
            options: embeddingsModels.map((m) => ({ value: m, label: m })),
            defaultValue: 'all-mpnet-base-v2',
            validation: { isRequired: true },
            ui: {
              description: config.enabledRagFeature
                ? 'When the RAG feature is enabled, the embeddings model cannot be configured'
                : undefined,
            },
          }),
          //TODO: add precision?
          embeddingsUmapNNeighboors: integer({
            defaultValue: 15,
            validation: { min: 1, isRequired: true },
          }),
          embeddingsUmapMinDist: float({
            defaultValue: 0.1,
            validation: { min: 0.0, max: 1.0, isRequired: true },
          }),
          embeddingsUmapMetric: select({
            options: umapMetrics,
            defaultValue: 'cosine',
            validation: { isRequired: true },
          }),
          hdbscanMinClusterSize: integer({
            defaultValue: 5,
            validation: { min: 1, isRequired: true },
          }),
          hdbscanMinSamples: integer({
            defaultValue: 1,
            validation: { min: 1, isRequired: true },
          }),
          hdbscanClusterSelectionEpsilon: float({
            defaultValue: 0.0,
            validation: { min: 0.0, max: 1.0, isRequired: true },
          }),
          hdbscanClusterSelectionMethod: select({
            options: [
              { value: 'eom', label: 'Excess of Mass' },
              { value: 'leaf', label: 'Leaf' },
            ],
            defaultValue: 'eom',
            validation: { isRequired: true },
          }),
        },
      }),

      users: relationship({ ref: 'User.datasets', many: true }),
    },
    hooks: {
      afterOperation: async (params) => {
        switch (params.operation) {
          case 'delete':
            await dataSetManager.delete(params.originalItem as unknown as DataSet);
            scheduleRestart(1000);
            break;
          case 'update':
          case 'create':
          default:
            if (params.originalItem) {
              await dataSetManager.index(params.originalItem.slug, false);
            }

            // Hacking keystone to store the original data file under a directory
            // named after the dataset id. This is necessary for ACL.
            if (params.inputData.originalData) {
              const newFilePath = `${params.item.id}/original-dataset.zip`;
              await params.context.prisma.dataSet.update({
                where: { id: params.item.id },
                data: { originalData_filename: newFilePath },
              });
              await rename(
                `${process.env.DATA_FOLDER}/file/${params.item.originalData_filename}`,
                `${process.env.DATA_FOLDER}/file/${newFilePath}`,
              );
              params.item.originalData_filename = newFilePath;
            }
            break;
        }
      },
    },
  }),
  ...generateDataSetsSchemas(),
};

export const extendGraphqlSchema = (schema: GraphQLSchema) => {
  return mergeSchemas({
    schemas: [schema],
    typeDefs: ``,
    resolvers: {
      JSON: GraphQLJSON,
    },
  });
};
