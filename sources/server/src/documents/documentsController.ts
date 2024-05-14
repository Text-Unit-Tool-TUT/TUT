import { Controller, Get, Path, Route } from 'tsoa';

import { DocumentsService } from './documentsService';

@Route('api/documents')
export class DocumentsController extends Controller {
  @Get('{dataset}/{documentId}')
  public async getDocument(@Path() dataset: string, @Path() documentId: string) {
    return new DocumentsService().get(dataset, documentId);
  }
}
