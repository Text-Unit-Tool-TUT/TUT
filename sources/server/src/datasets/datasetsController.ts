import { Controller, Get, Path, Route } from 'tsoa';

import { DatasetsService } from './datasetsService';

@Route('api/datasets')
export class DatasetsController extends Controller {
  @Get('/')
  public async listDatasets() {
    return new DatasetsService().getAll();
  }

  @Get('{datasetSlug}')
  public async getDataset(@Path() datasetSlug: string) {
    return new DatasetsService().getBySlug(datasetSlug);
  }
}
