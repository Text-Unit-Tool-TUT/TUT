import { Request as ExpressRequest } from 'express';
import { Controller, Get, Path, Query, Request, Route } from 'tsoa';

import config from '../config';
import { CollectionsService } from '../services/data/collectionsService';
import { DatasetsService } from '../services/data/datasetsService';

@Route('api/datasets/{datasetSlug}/collections')
export class CollectionsController extends Controller {
  collectionsService = new CollectionsService();
  dataset = new DatasetsService();

  @Get('{collectionId}')
  async getCollection(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Path() collectionId: string,
    @Query() from?: number,
    @Query() size?: number,
  ) {
    await this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.collectionsService.get(datasetSlug, collectionId, from, size);
  }
}
