import { Controller, Get, Path, Route } from 'tsoa';

import { CollectionsService } from './collectionsService';

@Route('api/collections')
export class CollectionsController extends Controller {
  collectionsService = new CollectionsService();

  @Get('{datasetSlug}/{collectionId}')
  async getCollection(@Path() datasetSlug: string, @Path() collectionId: string) {
    return this.collectionsService.get(datasetSlug, collectionId);
  }
}
