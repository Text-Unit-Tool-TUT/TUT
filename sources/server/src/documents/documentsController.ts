import { Controller, Get, Path, Route } from 'tsoa';

import { DocumentsService } from './documentsService';

@Route('api/documents')
export class DocumentsController extends Controller {
  ds = new DocumentsService();

  @Get('{datasetSlug}/{documentId}')
  async getDocument(@Path() datasetSlug: string, @Path() documentId: string) {
    return this.ds.get(datasetSlug, documentId);
  }
}
