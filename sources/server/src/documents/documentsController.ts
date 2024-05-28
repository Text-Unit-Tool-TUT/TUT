import { Controller, Get, Path, Route } from 'tsoa';

import { DocumentsService } from './documentsService';

@Route('api/documents')
export class DocumentsController extends Controller {
  @Get('{datasetSlug}/{documentId}')
  public async getDocument(@Path() datasetSlug: string, @Path() documentId: string) {
    return new DocumentsService().get(datasetSlug, documentId);
  }
}
