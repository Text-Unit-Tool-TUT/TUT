import { Request as ExpressRequest } from 'express';
import { Controller, Get, Path, Request, Route } from 'tsoa';

import config from '../config';
import { DatasetsService } from '../services/data/datasetsService';
import { DocumentsService } from '../services/data/documentsService';

@Route('api/datasets/{datasetSlug}/documents')
export class DocumentsController extends Controller {
  document = new DocumentsService();
  dataset = new DatasetsService();

  @Get('{documentId}')
  async getDocument(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Path() documentId: string,
  ) {
    await this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.document.get(datasetSlug, documentId);
  }
}
