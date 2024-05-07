console.log('CONFIG.TS');

export default {
  server: {
    port: process.env.SERVER_PORT || 3000,
  },
  elastic: {
    endpoint: process.env.ELASTICSEARCH_URL || 'http://localhost:9200/',
  },
};
