import { Controller, Get, Path, Route } from 'tsoa';

import { DatasetsService } from './datasetsService';

@Route('api/datasets')
export class DatasetsController extends Controller {
  @Get('/')
  public async listDatasets() {
    return new DatasetsService().getAll();
  }

  @Get('{datasetId}')
  public async getDataset(@Path() datasetId: string) {
    return new DatasetsService().get(datasetId);
  }
}
