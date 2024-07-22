import Boom from '@hapi/boom';
import { Readable } from 'stream';
import { Body, Controller, Get, Path, Post, Produces, Query, Route } from 'tsoa';

import { DatasetsService } from '../datasets/datasetsService';
import { Filter, TextUnitEs } from '../types';
import { TextUnitsService } from './textUnitsService';

@Route('api/datasets/{datasetSlug}/textUnits')
export class TextUnitsController extends Controller {
  tus = new TextUnitsService();
  ds = new DatasetsService();

  @Get('/{textUnitId}')
  @Produces('text/csv')
  async get(@Path() datasetSlug: string, @Path() textUnitId: string): Promise<TextUnitEs> {
    return this.tus.get(datasetSlug, textUnitId);
  }

  @Post('/search')
  async searchTextUnits(
    @Path() datasetSlug: string,
    @Body()
    body: {
      query: string;
      from?: number;
      size?: number;
      filters?: Record<string, Filter>;
      onlyIDs?: boolean;
    },
  ) {
    return new TextUnitsService().search({
      datasetSlug,
      ...{
        filters: {},
        from: 0,
        size: 30,
        onlyIDs: false,
      },
      ...body,
    });
  }

  @Post('/autocomplete')
  async autocomplete(
    @Path() datasetSlug: string,
    @Body()
    body: {
      field: string;
      query?: string;
      size?: number;
      filters?: Record<string, Filter>;
      includes?: string;
    },
  ) {
    return this.tus.autocomplete({
      datasetSlug,
      ...{
        query: '',
        filters: {},
        size: 5,
      },
      ...body,
    });
  }

  @Get('/similar')
  async similarTextUnits(
    @Path() datasetSlug: string,
    @Query() textUnitId: string,
    @Query() limit?: number,
  ) {
    return this.tus.similar(datasetSlug, textUnitId, limit);
  }

  @Get('/positions')
  @Produces('text/csv')
  async textUnitsPositions(@Path() datasetSlug: string): Promise<Readable> {
    const dataset = await this.ds.getBySlug(datasetSlug);
    if (!dataset) throw Boom.notFound(`Dataset ${datasetSlug} not found`);

    this.setHeader('Content-Type', 'text/csv');
    this.setHeader('Content-Disposition', `attachment; filename=${dataset.id}-positions.csv`);
    return this.tus.positions(dataset.id);
  }
}
