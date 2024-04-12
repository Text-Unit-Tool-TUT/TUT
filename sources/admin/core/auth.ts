// Welcome to some authentication for Keystone
//
// This is using @keystone-6/auth to add the following
// - A sign-in page for your Admin UI
// - A cookie-based stateless session strategy
//    - Using a User email as the identifier
//    - 30 day cookie expiration
//
// This file does not configure what Users can do, and the default for this starter
// project is to allow anyone - logged-in or not - to do anything.
//
// If you want to prevent random people on the internet from accessing your data,
// you can find out how by reading https://keystonejs.com/docs/guides/auth-and-access-control
//
// If you want to learn more about how our out-of-the-box authentication works, please
// read https://keystonejs.com/docs/apis/auth#authentication-api

import { createAuth } from '@keystone-6/auth';
import { randomBytes } from 'crypto';
import bcrypt from 'bcryptjs';

// see https://keystonejs.com/docs/apis/session for the session docs
import { statelessSessions } from '@keystone-6/core/session';
import { BaseListTypeInfo, MaybePromise } from '@keystone-6/core/types';
import type { Context } from '.keystone/types';
import { isNil } from 'lodash';

// for a stateless session, a SESSION_SECRET should always be provided
//   especially in production (statelessSessions will throw if SESSION_SECRET is undefined)
let sessionSecret = process.env.SESSION_SECRET;
if (!sessionSecret && process.env.NODE_ENV !== 'production') {
  sessionSecret = randomBytes(32).toString('hex');
}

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

    // it uses context.sudo() to do this, which bypasses any access control you might have
    //   you shouldn't use this in production
  },
});

// statelessSessions uses cookies for session tracking
//   these cookies have an expiry, in seconds
//   we use an expiry of 30 days for this starter
const sessionMaxAge = 60 * 60 * 24 * 30;

// you can find out more at https://keystonejs.com/docs/apis/session#session-api
const session = statelessSessions({
  maxAge: sessionMaxAge,
  secret: sessionSecret!,
});

export { session, withAuth };

export function datasetAdmin(dataSetSlug: string) {
  return ({ session }: { session?: BaseListTypeInfo['all']['session'] }): MaybePromise<boolean> => {
    return (
      session !== undefined &&
      session.data.role === 'datasetAdmin' &&
      session.data.datasets.find((d: any) => d.slug === dataSetSlug) !== undefined
    );
  };
}
export function datasetAdminOnly({
  session,
}: {
  session?: BaseListTypeInfo['all']['session'];
}): MaybePromise<boolean> {
  return !!session && session.data.role === 'datasetAdmin';
}
export function serverAdminOnly({
  session,
}: {
  session?: BaseListTypeInfo['all']['session'];
}): MaybePromise<boolean> {
  return !!session && session.data.role === 'serverAdmin';
}
export function anyAdminOnly({
  session,
}: {
  session?: BaseListTypeInfo['all']['session'];
}): MaybePromise<boolean> {
  return !!session && ['serverAdmin', 'datasetAdmin'].includes(session.data.role);
}

/**
 * Create (if needed) the server administrator user in the database
 * at the server startup
 * TODO: do this only in dev mode ?
 */
export async function initializeAdminUser(context: Context): Promise<void> {
  const name = process.env.ADMIN_USERNAME || 'admin';
  const adminUser = await context.prisma.user.findUnique({ where: { name } });
  if (isNil(adminUser)) {
    const password = bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'password', 10);
    const email = process.env.ADMIN_EMAIL || 'noreply@ouestware.com';
    await context.prisma.user.create({
      data: {
        name,
        password,
        email,
        role: 'serverAdmin',
      },
    });
  }
}
