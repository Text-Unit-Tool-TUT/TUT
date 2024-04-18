import type { CodegenConfig } from '@graphql-codegen/cli';

const config: CodegenConfig = {
  overwrite: true,
  schema: 'schema.graphql',
  documents: ['./admin/**/*.ts(x)?', './core/rest/**/*.ts(x)?', './core/components/**/*.ts(x)?'],
  generates: {
    './core/types/gql/': {
      preset: 'client',
      plugins: [],
    },
  },
};

export default config;
