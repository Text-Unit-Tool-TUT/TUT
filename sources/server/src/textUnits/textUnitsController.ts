import { Readable } from 'stream';
import { Body, Controller, Get, Path, Post, Produces, Query, Route } from 'tsoa';

import { Filter } from '../types';
import { TextUnitsService } from './textUnitsService';

@Route('api/textUnits')
export class TextUnitsController extends Controller {
  @Post('/search/{datasetSlug}')
  public async searchTextUnits(
    @Path() datasetSlug: string,
    @Body()
    {
      query,
      filters = {},
      from = 0,
      size = 30,
      onlyIDs = false,
    }: {
      query: string;
      from?: number;
      size?: number;
      filters?: Record<string, Filter>;
      onlyIDs?: boolean;
    },
  ) {
    return new TextUnitsService().search({
      datasetSlug,
      query,
      filters,
      from,
      size,
      onlyIDs,
    });
  }

  @Post('/autocomplete/{datasetSlug}')
  public async autocomplete(
    @Path() datasetSlug: string,
    @Body()
    {
      field,
      query = '',
      filters = {},
      size = 5,
      includes,
    }: {
      field: string;
      query?: string;
      size?: number;
      filters?: Record<string, Filter>;
      includes?: string;
    },
  ) {
    return new TextUnitsService().autocomplete({
      datasetSlug,
      query,
      filters,
      size,
      field,
      includes,
    });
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
