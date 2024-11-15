import Boom from '@hapi/boom';
import { Request as ExpressRequest } from 'express';
import { Body, Controller, Get, Post, Request, Route } from 'tsoa';

import { user } from '../services/user';

@Route('api/auth')
export class AuthController extends Controller {
  user = user;

  @Post('/')
  async login(
    @Body()
    body: {
      login: string;
      password: string;
    },
  ) {
    return user.login(body.login, body.password);
  }

  @Get('/whoami')
  async whoami(@Request() request: ExpressRequest) {
    const user = await this.user.whoami(request.cookies.tut);
    if (!user) throw Boom.unauthorized('Not authenticated');
    return user;
  }
}
