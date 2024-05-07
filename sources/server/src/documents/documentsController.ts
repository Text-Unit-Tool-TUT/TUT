import { Controller, Get, Path, Route } from 'tsoa';

import { DocumentsService } from './documentsService';

@Route('documents')
export class UsersController extends Controller {
  @Get('{dataset}/{documentId}')
  public async getUser(@Path() dataset: string, @Path() documentId: string) {
    return new DocumentsService().get(dataset, documentId);
  }
}
