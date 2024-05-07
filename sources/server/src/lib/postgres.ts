import { Client } from 'pg';

import config from './config';

export const client = new Client({
  host: config.postgres.host,
  user: config.postgres.user,
  password: config.postgres.password,
  database: config.postgres.db,
});

client.connect();
