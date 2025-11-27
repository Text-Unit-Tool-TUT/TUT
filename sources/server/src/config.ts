export default {
  dataFolder: process.env.DATA_FOLDER || '/',
  sessionCookieName: 'keystonejs-session',
  server: {
    port: process.env.SERVER_PORT || 4000,
  },
  elastic: {
    host: process.env.ELASTICSEARCH_URL || 'http://localhost:9200/',
  },
  keystone: {
    graphql: process.env.KEYSTONE_GRAPHQL_ENDPOINT || 'http://localhost:3000/admin/api/graphql',
  },
  ollama: {
    url: process.env.OLLAMA_URL || 'http://localhost:11434',
    model: process.env.OLLAMA_MODEL || 'llama3',
  },
};
