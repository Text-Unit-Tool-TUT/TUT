import { Request as ExpressRequest } from 'express';
import { Controller, Get, Path, Query, Request, Route } from 'tsoa';

import { DatasetsService } from '../services/data/datasetsService';
import { SourcesService } from '../services/data/sourcesService';

@Route('api/datasets/{datasetSlug}/sources')
export class SourcesController extends Controller {
  sourcesService = new SourcesService();
  dataset = new DatasetsService();

  @Get('{sourceId}')
  async getSource(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Path() sourceId: string,
    @Query() from?: number,
    @Query() size?: number,
  ) {
    await this.dataset.getAndcheckDatasetAcl(datasetSlug, request.cookies.tut);
    return this.sourcesService.get(datasetSlug, sourceId, from, size);
  }
}
