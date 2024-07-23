import Boom from '@hapi/boom';
import { Body, Controller, Post, Route } from 'tsoa';

import { gql, graphql } from '../services/graphql';

@Route('api/auth')
export class AuthController extends Controller {
  graphql = graphql;

  @Post('/')
  async login(
    @Body()
    body: {
      login: string;
      password: string;
    },
  ): Promise<{ token: string; name: string }> {
    const document = gql`
      mutation AuthenticateUserWithPassword($login: String!, $password: String!) {
        authenticateUserWithPassword(name: $login, password: $password) {
          ... on UserAuthenticationWithPasswordSuccess {
            sessionToken
            item {
              name
            }
          }
          ... on UserAuthenticationWithPasswordFailure {
            message
          }
        }
      }
    `;

    const resp = await this.graphql.mutation(document, body);
    if (
      resp.data &&
      resp.data.authenticateUserWithPassword &&
      resp.data.authenticateUserWithPassword.item.name
    ) {
      return {
        token: resp.data.authenticateUserWithPassword.sessionToken,
        name: resp.data.authenticateUserWithPassword.item.name,
      };
    }
    throw Boom.badRequest('Authentication failed.');
  }
}
