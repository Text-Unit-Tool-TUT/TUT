import { config } from '@keystone-6/core';

// authentication is configured separately here too, but you might move this elsewhere
// when you write your list-level access control functions, as they typically rely on session data
import { initializeAdminUser, session, withAuth } from './core/auth';
import { config as appConfig } from './core/config';
import { hasRestAPIAccess } from './core/rest/checkAuth';
import { checkOriginalData } from './core/rest/checkOriginalData';
import { generateEmbeddings, getEmbeddingsProcessStatus } from './core/rest/embeddings';
import { exportData } from './core/rest/export';
import { importOriginalData } from './core/rest/import';
import { indexDataSet } from './core/rest/indexDataSet';
import { reduceEmbeddings } from './core/rest/reduction';
import { resetDataSet } from './core/rest/reset';
import dataSetManager from './core/services/data/Dataset';
import { extendGraphqlSchema, lists } from './schema';
// to keep this file tidy, we define our schema in a different file
import type { Context } from '.keystone/types';

export default withAuth(
  config({
    db: {
      provider: 'postgresql',
      url: process.env.POSTGRES_URL || 'postgres://postgres:postgres@localhost:5432/keystone',
      enableLogging: true,
      onConnect: async (context: Context) => {
        // init admin user
        await initializeAdminUser(context);

        // if private dataset only, check that all datasets are private
        // otherwise, set all datasets to private
        if (appConfig.onlyPrivateDatasets) {
          const datasets = await dataSetManager.listAllPublic();
          if (datasets.length > 0) {
            await context.prisma.dataSet.updateMany({
              where: { isPublic: true },
              data: { isPublic: false },
            });
            for (let dataset of datasets) {
              await dataSetManager.index(dataset.slug, false);
            }
          }
        }
      },
    },
    ui: {
      basePath: '/admin',
    },
    extendGraphqlSchema,
    graphql: {
      path: '/admin/api/graphql',
    },
    lists,
    session,
    storage: {
      originalData: {
        kind: 'local',
        type: 'file',
        storagePath: `${process.env.DATA_FOLDER || './data'}/file`,
        generateUrl: (path) => `/data/file${path}`,
        serverRoute: {
          path: '/data/file',
        },
      },
      media: {
        kind: 'local',
        type: 'image',
        storagePath: `${process.env.DATA_FOLDER || './data'}/media`,
        generateUrl: (path) => `/data/media${path}`,
        serverRoute: {
          path: '/data/media',
        },
      },
    },
    server: {
      maxFileSize: 500 * 1024 * 1024, // 500MB
      extendExpressApp: (app, commonContext) => {
        app.use('/admin/api/rest', async (req, res, next) => {
          (req as typeof req & { context: Context }).context = await commonContext.withRequest(
            req,
            res,
          );
          hasRestAPIAccess(req, res, next);
        });
        app.get('/admin/api/rest/check/:dataSetId', checkOriginalData);
        app.get('/admin/api/rest/import/:dataSetId', importOriginalData);
        app.get('/admin/api/rest/export/:dataSetId', exportData);
        app.get('/admin/api/rest/reset/:dataSetId', resetDataSet);
        app.get('/admin/api/rest/embeddings-generate/:dataSetId', generateEmbeddings);
        app.get('/admin/api/rest/embeddings-reduce/:dataSetId', reduceEmbeddings);
        app.get('/admin/api/rest/embeddings-status/:dataSetId', getEmbeddingsProcessStatus);
        app.get('/admin/api/rest/index-dataset/:dataSetId', indexDataSet);
      },
    },
  }),
);
