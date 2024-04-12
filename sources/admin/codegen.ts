import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: 'schema.graphql',
  documents: ['./admin/**/*.ts(x)?', './rest/**/*.ts(x)?'],

  generates: {
    './gql/': {
      preset: 'client',
      plugins: [],
    },
  },
};

export default config;
