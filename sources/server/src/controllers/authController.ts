import Boom from '@hapi/boom';
import { Request as ExpressRequest } from 'express';
import { Body, Controller, Get, Post, Request, Route } from 'tsoa';

import config from '../config';
import { user } from '../services/user';

@Route('api/auth')
export class AuthController extends Controller {
  user = user;

  @Post('/login')
  async login(
    @Body()
    body: {
      login: string;
      password: string;
    },
  ) {
    const data = await user.login(body.login, body.password);
    this.setHeader('Set-Cookie', `${config.sessionCookieName}=${data.token}; path=/;`);
    return data;
  }

  @Post('/logout')
  async logout() {
    this.setHeader(
      'Set-Cookie',
      `${config.sessionCookieName}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`,
    );
  }

  @Get('/whoami')
  async whoami(@Request() request: ExpressRequest) {
    const user = await this.user.whoami(request.cookies[config.sessionCookieName]);
    if (!user) throw Boom.unauthorized('Not authenticated');
    return user;
  }
}
