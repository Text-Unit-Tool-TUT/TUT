import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: process.env.KEYSTONE_GRAPHQL_ENDPOINT || 'http://localhost:3000/admin/api/graphql',
  documents: ['./src/**/*.ts'],
  generates: {
    './src/generated/gql/': {
      preset: 'client',
      plugins: [],
    },
  },
};

export default config;
