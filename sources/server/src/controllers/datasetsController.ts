import { Request as ExpressRequest } from 'express';
import { Controller, Get, Path, Request, Route } from 'tsoa';

import config from '../config';
import { DatasetsService } from '../services/data/datasetsService';
import { user } from '../services/user';

@Route('api/datasets')
export class DatasetsController extends Controller {
  dataset = new DatasetsService();
  user = user;

  @Get('/')
  public async listDatasets(@Request() request: ExpressRequest) {
    const currentUser = await this.user.whoami(request.cookies[config.sessionCookieName]);
    return this.dataset.getAll(currentUser);
  }

  @Get('{datasetSlug}')
  public async getDataset(@Request() request: ExpressRequest, @Path() datasetSlug: string) {
    return this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
  }
}
