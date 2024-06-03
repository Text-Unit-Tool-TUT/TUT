export default {
  dataFolder: process.env.DATA_FOLDER || '/',
  server: {
    port: process.env.SERVER_PORT || 4000,
  },
  elastic: {
    host: process.env.ELASTICSEARCH_URL || 'http://localhost:9200/',
  },
  postgres: {
    host: process.env.POSTGRES_HOST || 'postgres',
    user: process.env.POSTGRES_USER || 'postgres',
    password: process.env.POSTGRES_PASSWORD || 'postgres',
    db: process.env.POSTGRES_DB || 'postgres',
  },
};
