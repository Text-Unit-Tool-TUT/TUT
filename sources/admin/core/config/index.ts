export const config = {
  onlyPrivateDatasets: process.env.ONLY_PRIVATE_DATASETS === 'true',
  enabledRagFeature: process.env.ENABLE_RAG_FEATURE === 'true',
  defaultAdmin: {
    name: process.env.ADMIN_USERNAME || 'admin',
    email: process.env.ADMIN_USERNAME || 'admin@tut.org',
    password: process.env.ADMIN_PASSWORD || 'mydummypassword',
  },
  session: {
    secret: process.env.SESSION_SECRET || 'mZRGn3cHCOQliQruFqssQgOivvoJ4iNI',
    maxAge: 60 * 60 * 24 * 30, // we use an expiry of 30 days for this starter
  },
  elasticsearch: {
    url: process.env.ELASTICSEARCH_URL || 'http://localhost:9200',
    batchSize: 10000,
  },
  postgres: {
    url: process.env.POSTGRES_URL || 'postgres://postgres:postgres@localhost:5432/tut',
  },
};
