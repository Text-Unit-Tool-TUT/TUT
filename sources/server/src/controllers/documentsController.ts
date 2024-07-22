import { Controller, Get, Path, Route } from 'tsoa';

import { DocumentsService } from '../services/data/documentsService';

@Route('api/datasets/{datasetSlug}/documents')
export class DocumentsController extends Controller {
  ds = new DocumentsService();

  @Get('{documentId}')
  async getDocument(@Path() datasetSlug: string, @Path() documentId: string) {
    return this.ds.get(datasetSlug, documentId);
  }
}
