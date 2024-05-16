import { Controller, Get, Path, Query, Route } from 'tsoa';

import { TextUnitsService } from './textUnitsService';

@Route('api/textUnits')
export class TextUnitsController extends Controller {
  @Get('/search/{datasetId}')
  public async searchTextUnits(
    @Path() datasetId: string,
    @Query() query: string,
    @Query() from: number,
  ) {
    return new TextUnitsService().search(datasetId, query, from);
  }

  @Get('/similar/{datasetId}')
  public async similarTextUnits(
    @Path() datasetId: string,
    @Query() textUnitId: string,
    @Query() limit?: number,
  ) {
    return new TextUnitsService().similar(datasetId, textUnitId, limit);
  }
}
