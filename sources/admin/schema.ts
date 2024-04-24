import { list } from '@keystone-6/core';
import {
  file,
  json,
  password,
  relationship,
  select,
  text,
  timestamp,
} from '@keystone-6/core/fields';

import type { Lists } from '.keystone/types';
import { isAnyAdmin, isServerAdmin } from './core/auth';
import { generateDataSetsSchemas } from './core/schema.dataset';
import { DatasetManager } from './core/services/data/Dataset';
import { DataSet, DataSetInSession } from './core/types';
import { slugify } from './core/utils/slugs';
import { readOnlyFieldUI } from './core/utils/ui';

const dataSetManager = new DatasetManager();

export const lists: Lists = {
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
            console.log('in slug hook');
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
      status: select({
        access: {
          create: () => false,
          update: () => false,
          read: isAnyAdmin,
        },
        ui: {
          ...readOnlyFieldUI,
        },
        type: 'enum',
        options: [
          { label: 'Empty', value: 'empty' },
          { label: 'Data validated', value: 'data_checked' },
          { label: 'Imported', value: 'imported' },
          { label: 'Embeddings calculated', value: 'embeddings_done' },
          { label: 'Ready', value: 'indexed' },
        ],
        defaultValue: 'empty',
      }),
      extraFieldsSchema: json({
        ui: {
          ...readOnlyFieldUI,
        },
      }),
      importLog: json({
        ui: {
          ...readOnlyFieldUI,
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
            dataSetManager.index(params.item.id);
            break;
        }
      },
    },
  }),
  ...generateDataSetsSchemas(),
};
