import { mergeSchemas } from '@graphql-tools/schema';
import { group, list } from '@keystone-6/core';
import {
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
import { getDatasetTasksField } from './core/components/datasetTasks/utils';
import { generateDataSetsSchemas } from './core/schema.dataset';
import dataSetManager from './core/services/data/Dataset';
import { DataSet, DataSetInSession, DataSetStatusEnum } from './core/types';
import { saveJson } from './core/utils/filesystem';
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
    access: isServerAdmin,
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
      originalData: file({ storage: 'originalData' }),
      ...getDatasetTasksField(),
      status: select({
        access: {
          create: () => false,
          update: () => false,
          read: isAnyAdmin,
        },
        ui: {
          ...readOnlyFieldUI,
        },
        type: 'integer',
        options: Object.entries(DataSetStatusEnum)
          .map(([label, value]) => {
            if (typeof value === 'number') return { label, value };
            else return null;
          })
          .filter((o): o is { label: string; value: number } => o !== null),
        defaultValue: 0,
      }),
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
          embeddingsModel: select({
            options: embeddingsModels.map((m) => ({ value: m, label: m })),
            defaultValue: 'all-mpnet-base-v2',
            validation: { isRequired: true },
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
      afterOperation: (params) => {
        switch (params.operation) {
          case 'delete':
            // enum on status is nullable on prisma mode not in our type => forcing cast
            dataSetManager.delete(params.originalItem as unknown as DataSet).then(() => {
              // we must restart for dataset sub-tables to disappear from admin
              process.exit();
            });
            break;
          default:
            if (params.originalItem) dataSetManager.index(params.originalItem.slug, false);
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
