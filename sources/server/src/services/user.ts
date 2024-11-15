import Boom from '@hapi/boom';

import { gql, graphql } from './graphql';

export interface UserData {
  id: string;
  name: string;
  email: string;
  role: string;
  datasets: Array<{ id: string; slug: string }>;
}

export class User {
  graphql = graphql;

  async login(login: string, password: string): Promise<{ token: string; user: UserData }> {
    const document = gql`
      mutation AuthenticateUserWithPassword($login: String!, $password: String!) {
        authenticateUserWithPassword(name: $login, password: $password) {
          ... on UserAuthenticationWithPasswordSuccess {
            sessionToken
            item {
              id
              name
              email
              role
              datasets {
                id
                slug
              }
            }
          }
          ... on UserAuthenticationWithPasswordFailure {
            message
          }
        }
      }
    `;

    const resp = await this.graphql.mutation(document, { login, password });
    if (
      resp.data &&
      resp.data.authenticateUserWithPassword &&
      resp.data.authenticateUserWithPassword.item.name
    ) {
      return {
        token: resp.data.authenticateUserWithPassword.sessionToken,
        user: resp.data.authenticateUserWithPassword.item.name,
      };
    }
    throw Boom.badRequest('Authentication failed.');
  }

  async whoami(token?: string): Promise<UserData | undefined> {
    if (!token) return undefined;

    const document = gql`
      query Query {
        result: authenticatedItem {
          ... on User {
            id
            name
            email
            role
            datasets {
              id
              slug
            }
          }
        }
      }
    `;

    const resp = await this.graphql.query<{ result: UserData }>(
      document,
      {},
      {
        fetchOptions: {
          headers: { Authorization: `${token}` },
        },
      },
    );
    if (resp.error) {
      console.error(resp.error);
    }

    return resp.data?.result;
  }
}

export const user = new User();
