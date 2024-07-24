import { Controller, Get, Path, Query, Route } from 'tsoa';

import { SourcesService } from '../services/data/sourcesService';

@Route('api/datasets/{datasetSlug}/sources')
export class SourcesController extends Controller {
  sourcesService = new SourcesService();

  @Get('{sourceId}')
  async getSource(
    @Path() datasetSlug: string,
    @Path() sourceId: string,
    @Query() from?: number,
    @Query() size?: number,
  ) {
    return this.sourcesService.get(datasetSlug, sourceId, from, size);
  }
}
