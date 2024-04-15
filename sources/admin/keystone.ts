// Welcome to Keystone!
//
// This file is what Keystone uses as the entry-point to your headless backend
//
// Keystone imports the default export of this file, expecting a Keystone configuration object
//   you can find out more at https://keystonejs.com/docs/apis/config
import { config } from '@keystone-6/core';

// to keep this file tidy, we define our schema in a different file
import type { Context } from '.keystone/types';
import { lists } from './schema';

// authentication is configured separately here too, but you might move this elsewhere
// when you write your list-level access control functions, as they typically rely on session data
import { initializeAdminUser, session, withAuth } from './core/auth';
import { importOriginalData } from './core/rest/import';
import { insertOriginalDataInDataSet } from './core/scripts/insertOriginalDataInDataSet';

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
        await Promise.all(
          dataSetToInsert.map(async (dataSet) => {
            console.log(`inserting ${dataSet.originalData_filename} in ${dataSet.slug}`);
            await insertOriginalDataInDataSet(context, dataSet);
          })
        );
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
          /*
            WARNING: normally if you're adding custom properties to an
            express request type, you might extend the global Express namespace...
            ... we're not doing that here because we're in a Typescript monorepo
            so we're casting the request instead :)
          */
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
