import type { Context } from '.keystone/types';
import { config } from '@keystone-6/core';
import { exec } from 'child_process';

// to keep this file tidy, we define our schema in a different file
import { lists } from './schema';

// authentication is configured separately here too, but you might move this elsewhere
// when you write your list-level access control functions, as they typically rely on session data
import { initializeAdminUser, session, withAuth } from './core/auth';
import { importOriginalData } from './core/rest/import';
import { DatasetManager } from './core/services/data/Dataset';

export default withAuth(
  config({
    db: {
      // we're using sqlite for the fastest startup experience
      //   for more information on what database might be appropriate for you
      //   see https://keystonejs.com/docs/guides/choosing-a-database#title
      provider: 'postgresql',
      url: process.env.POSTGRES_URL || 'postgres://postgres:postgres@localhost:5432/keystone',
      enableLogging: true,
      onConnect: async (context: Context) => {
        await initializeAdminUser(context);
        // is there data insertions to be done on some datasets
        const dataSetToInsert = await context.prisma.dataSet.findMany({
          where: { status: 'insert_todo', originalData_filename: { not: null } },
        });
        if (dataSetToInsert.length > 0) {
          const datasetManager = new DatasetManager();
          await Promise.all(
            dataSetToInsert.map(async (dataSet) => {
              console.log(`inserting ${dataSet.originalData_filename} in ${dataSet.slug}`);
              try {
                await datasetManager.insertOriginalData(dataSet.id);
                // generate embeddings for newly created textunit
                await exec(
                  `npm run pm2 -- start "./core/services/embeddings/.venv/bin/python ./core/services/embeddings/embeddings.py ${dataSet.slug}" --no-autorestart --name ${dataSet.slug}_embeddings`
                );
              } catch (error) {
                console.error(`could not insert data into dataset ${dataSet.slug}`);
                console.error(error);
                return 0;
              }
            })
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
        storagePath: process.env.DATA_FOLDER || './data',
        generateUrl: (path) => `/admin/data${path}`,
        serverRoute: {
          path: '/admin/data',
        },
      },
    },
    server: {
      extendExpressApp: (app, commonContext) => {
        app.use('/admin/api/rest', async (req, res, next) => {
          (req as typeof req & { context: Context }).context = await commonContext.withRequest(
            req,
            res
          );
          next();
        });
        app.get('/admin/api/rest/import/:dataSetId', importOriginalData);
      },
    },
  })
);
