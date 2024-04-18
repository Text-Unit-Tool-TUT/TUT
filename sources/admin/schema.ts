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
import { DataSetInSession } from './core/types';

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
      slug: text({ validation: { isRequired: true }, isIndexed: 'unique' }),
      //TODO: add hook to generate slug
      originalData: file({ storage: 'originalData' }),
      status: select({
        access: {
          create: () => false,
          update: () => false,
          read: isAnyAdmin,
        },
        // TODO: make it readonly to all humans
        type: 'enum',
        options: [
          { label: 'Empty', value: 'empty' },
          { label: 'Data insert to be done', value: 'insert_todo' },
          { label: 'Ready', value: 'ready' },
        ],
        defaultValue: 'empty',
      }),
      extraFieldsSchema: json({
        // TODO: make it readonly to all humans
      }),
      importLog: json({}),
      users: relationship({ ref: 'User.datasets', many: true }),
    },
    hooks: {
      afterOperation: (params) => {
        switch (params.operation) {
          case 'delete':
            dataSetManager.delete(params.originalItem).then(() => {
              // we must restart for dataset sub-tables to disappear from admin
              process.exit();
            });
            break;
          default:
            dataSetManager.createOrUpdate(params.item.id);
            break;
        }
      },
    },
  }),
  ...generateDataSetsSchemas(),
};
