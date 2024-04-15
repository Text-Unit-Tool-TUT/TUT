import { list } from '@keystone-6/core';
import { file, password, relationship, select, text, timestamp } from '@keystone-6/core/fields';

import type { Lists } from '.keystone/types';
import { anyAdminOnly, serverAdminOnly } from './core/auth';
import { dataSetsSchemas } from './core/schema.dataset';

export const lists: Lists = {
  User: list({
    access: anyAdminOnly,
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
          update: serverAdminOnly,
        },
      }),
      datasets: relationship({
        ref: 'DataSet.users',
        many: true,
        access: {
          update: serverAdminOnly,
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
        create: serverAdminOnly,
        query: anyAdminOnly,
        delete: serverAdminOnly,
        update: anyAdminOnly,
      },
      filter: {
        query: (props) => {
          return serverAdminOnly(props)
            ? true
            : { slug: { in: props.session.data.datasets.map((d: any) => d.slug) } };
        },
        update: (props) => {
          return serverAdminOnly(props)
            ? true
            : { slug: { in: props.session.data.datasets.map((d: any) => d.slug) } };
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
          read: anyAdminOnly,
        },
        type: 'enum',
        options: [
          { label: 'Empty', value: 'empty' },
          { label: 'Data insert to be done', value: 'insert_todo' },
          { label: 'Ready', value: 'ready' },
        ],
        defaultValue: 'empty',
      }),
      users: relationship({ ref: 'User.datasets', many: true }),
    },
    //TODO: delete dataset related tables on deletion
  }),
  ...dataSetsSchemas(),
};
