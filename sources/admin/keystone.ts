import { config } from '@keystone-6/core';

// authentication is configured separately here too, but you might move this elsewhere
// when you write your list-level access control functions, as they typically rely on session data
import { initializeAdminUser, session, withAuth } from './core/auth';
import { hasRestAPIAccess } from './core/rest/checkAuth';
import { checkOriginalData } from './core/rest/checkOriginalData';
import { generateEmbeddings, getEmbeddingsProcessStatus } from './core/rest/embeddings';
import { importOriginalData } from './core/rest/import';
import { indexDataSet } from './core/rest/indexDataSet';
import { reduceEmbeddings } from './core/rest/reduction';
import { resetDataSet } from './core/rest/reset';
import { DatasetManager } from './core/services/data/Dataset';
import { DataSetStatusEnum } from './core/types';
import { lists } from './schema';
// to keep this file tidy, we define our schema in a different file
import type { Context } from '.keystone/types';

export default withAuth(
  config({
    db: {
      provider: 'postgresql',
      url: process.env.POSTGRES_URL || 'postgres://postgres:postgres@localhost:5432/keystone',
      enableLogging: true,
      onConnect: async (context: Context) => {
        await initializeAdminUser(context);
        // is there data insertions to be done on some datasets
        const dataSetToInsert = await context.prisma.dataSet.findMany({
          where: { status: DataSetStatusEnum.DataChecked, originalData_filename: { not: null } },
        });
        if (dataSetToInsert.length > 0) {
          const datasetManager = new DatasetManager();
          await Promise.all(
            dataSetToInsert.map(async (dataSet) => {
              console.log(`inserting ${dataSet.originalData_filename} in ${dataSet.slug}`);
              try {
                await datasetManager.insertOriginalData(dataSet.id);
              } catch (error) {
                console.error(`could not insert data into dataset ${dataSet.slug}`);
                console.error(error);
              }
            }),
          );
        }
      },
    },
    ui: {
      basePath: '/admin',
    },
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
        generateUrl: (path) => `/admin/data/file${path}`,
        serverRoute: {
          path: '/admin/data/file',
        },
      },
      media: {
        kind: 'local',
        type: 'image',
        storagePath: `${process.env.DATA_FOLDER || './data'}/media`,
        generateUrl: (path) => `/admin/data/media${path}`,
        serverRoute: {
          path: '/admin/data/media',
        },
      },
    },
    server: {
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
        app.get('/admin/api/rest/reset/:dataSetId', resetDataSet);
        app.get('/admin/api/rest/embeddings-generate/:dataSetId', generateEmbeddings);
        app.get('/admin/api/rest/embeddings-reduce/:dataSetId', reduceEmbeddings);
        app.get('/admin/api/rest/embeddings-status/:dataSetId', getEmbeddingsProcessStatus);
        app.get('/admin/api/rest/index-dataset/:dataSetId', indexDataSet);
      },
    },
  }),
);
