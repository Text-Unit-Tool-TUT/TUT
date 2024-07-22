import { Client, fetchExchange, gql } from '@urql/core';

import config from '../config';

const graphql = new Client({ url: config.keystone.graphql, exchanges: [fetchExchange] });

export { graphql, gql };
