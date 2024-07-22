import Boom from '@hapi/boom';
import { Controller, Get, Path, Route } from 'tsoa';

import { DatasetsService } from '../services/data/datasetsService';

@Route('api/datasets')
export class DatasetsController extends Controller {
  dataset = new DatasetsService();

  @Get('/')
  public async listDatasets() {
    return this.dataset.getAll();
  }

  @Get('{datasetSlug}')
  public async getDataset(@Path() datasetSlug: string) {
    const data = await this.dataset.getBySlug(datasetSlug);
    if (data === null) throw Boom.notFound(`Dataset ${datasetSlug} not found`);
    return data;
  }
}
