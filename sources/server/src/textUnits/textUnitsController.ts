import { Readable } from 'stream';
import { Controller, Get, Path, Produces, Query, Route } from 'tsoa';

import { TextUnitsService } from './textUnitsService';

@Route('api/textUnits')
export class TextUnitsController extends Controller {
  @Get('/search/{datasetSlug}')
  public async searchTextUnits(
    @Path() datasetSlug: string,
    @Query() query: string,
    @Query() from: number,
  ) {
    return new TextUnitsService().search(datasetSlug, query, from);
  }

  @Get('/similar/{datasetSlug}')
  public async similarTextUnits(
    @Path() datasetSlug: string,
    @Query() textUnitId: string,
    @Query() limit?: number,
  ) {
    return new TextUnitsService().similar(datasetSlug, textUnitId, limit);
  }

  @Get('/positions/{datasetId}')
  @Produces('text/csv')
  public async textUnitsPositions(@Path() datasetId: string): Promise<Readable> {
    this.setHeader('Content-Type', 'text/csv');
    this.setHeader('Content-Disposition', `attachment; filename=${datasetId}-positions.csv`);
    return new TextUnitsService().positions(datasetId);
  }
}
