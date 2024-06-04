import { createAuth } from '@keystone-6/auth';
import { statelessSessions } from '@keystone-6/core/session';
import { BaseListTypeInfo } from '@keystone-6/core/types';
import bcrypt from 'bcryptjs';
import { isNil } from 'lodash';

import { config } from './config';
import { DataSetInSession } from './types';
import type { Context } from '.keystone/types';

// withAuth is a function we can use to wrap our base configuration
const { withAuth } = createAuth({
  listKey: 'User',
  identityField: 'name',
  // this is a GraphQL query fragment for fetching what data will be attached to a context.session
  //   this can be helpful for when you are writing your access control functions
  //   you can find out more at https://keystonejs.com/docs/guides/auth-and-access-control
  sessionData: 'id name role datasets{slug id} createdAt',
  secretField: 'password',
  // WARNING: remove initFirstItem functionality in production
  //   see https://keystonejs.com/docs/config/auth#init-first-item for more
  initFirstItem: {
    // if there are no items in the database, by configuring this field
    //   you are asking the Keystone AdminUI to create a new user
    //   providing inputs for these fields
    fields: ['name', 'email', 'role', 'password'],
  },
});

const session = statelessSessions(config.session);
export { session, withAuth };

type OperationParams = { session?: BaseListTypeInfo['all']['session'] };

/**
 * Return a function to check if the user in the session is an admin of the given dataset.
 */
export function getIsDatasetAdmin(dataSetSlug: string): ({ session }: OperationParams) => boolean {
  return ({ session }) =>
    session !== undefined &&
    (session.data.role === 'serverAdmin' ||
      (session.data.role === 'datasetAdmin' &&
        session.data.datasets.find((d: DataSetInSession) => d.slug === dataSetSlug) !== undefined));
}

/**
 * Check if the user in the session has the role `serverAdmin`.
 */
export function isServerAdmin({ session }: OperationParams): boolean {
  return !!session && session.data.role === 'serverAdmin';
}

/**
 * Check if the user in the session has the role `datasetAdmin`.
 */
export function isDatasetAdmin({ session }: OperationParams): boolean {
  return !!session && session.data.role === 'datasetAdmin';
}

/**
 * Check if the user in the session is an admin (server or dataset).
 */
export function isAnyAdmin({ session }: OperationParams): boolean {
  return !!session && ['serverAdmin', 'datasetAdmin'].includes(session.data.role);
}

/**
 * Create (if needed) the server administrator user in the database
 * at the server startup
 * TODO: do this only in dev mode ?
 */
export async function initializeAdminUser(context: Context): Promise<void> {
  const defaultAdmin = config.defaultAdmin;
  const adminUser = await context.prisma.user.findUnique({ where: { name: defaultAdmin.name } });
  if (isNil(adminUser)) {
    await context.prisma.user.create({
      data: {
        ...defaultAdmin,
        password: bcrypt.hashSync(defaultAdmin.password, 10),
        role: 'serverAdmin',
      },
    });
  }
}
