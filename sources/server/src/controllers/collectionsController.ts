import { Controller, Get, Path, Route } from 'tsoa';

import { CollectionsService } from '../services/data/collectionsService';

@Route('api/datasets/{datasetSlug}/collections')
export class CollectionsController extends Controller {
  collectionsService = new CollectionsService();

  @Get('{collectionId}')
  async getCollection(@Path() datasetSlug: string, @Path() collectionId: string) {
    return this.collectionsService.get(datasetSlug, collectionId);
  }
}
