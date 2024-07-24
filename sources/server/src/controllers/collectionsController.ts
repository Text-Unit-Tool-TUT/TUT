import { Controller, Get, Path, Query, Route } from 'tsoa';

import { CollectionsService } from '../services/data/collectionsService';

@Route('api/datasets/{datasetSlug}/collections')
export class CollectionsController extends Controller {
  collectionsService = new CollectionsService();

  @Get('{collectionId}')
  async getCollection(
    @Path() datasetSlug: string,
    @Path() collectionId: string,
    @Query() from?: number,
    @Query() size?: number,
  ) {
    return this.collectionsService.get(datasetSlug, collectionId, from, size);
  }
}
