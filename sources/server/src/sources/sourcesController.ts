import { Controller, Get, Path, Route } from 'tsoa';

import { SourcesService } from './sourcesService';

@Route('api/sources')
export class SourcesController extends Controller {
  sourcesService = new SourcesService();

  @Get('{datasetSlug}/{sourceId}')
  async getSource(@Path() datasetSlug: string, @Path() sourceId: string) {
    return this.sourcesService.get(datasetSlug, sourceId);
  }
}
