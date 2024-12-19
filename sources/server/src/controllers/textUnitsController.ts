import Boom from '@hapi/boom';
import { Filter } from '@ouestware/facets';
import { on } from 'events';
import { Request as ExpressRequest } from 'express';
import { Readable } from 'stream';
import { Body, Controller, Get, Path, Post, Produces, Query, Request, Route } from 'tsoa';

import config from '../config';
import { DatasetsService } from '../services/data/datasetsService';
import { TextUnitsService } from '../services/data/textUnitsService';
import { TextUnitEs } from '../types';

@Route('api/datasets/{datasetSlug}')
export class TextUnitsController extends Controller {
  textunits = new TextUnitsService();
  datasets = new DatasetsService();

  @Get('/textUnits/{textUnitId}')
  @Produces('text/csv')
  async get(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Path() textUnitId: string,
  ): Promise<TextUnitEs> {
    await this.datasets.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.textunits.get(datasetSlug, textUnitId);
  }

  @Post('/textUnits/{textUnitId}/tags')
  async updateTags(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Path() textUnitId: string,
    @Body() body: { tags: string[] },
  ) {
    await this.datasets.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.textunits.updateTags(
      datasetSlug,
      textUnitId,
      body.tags,
      request.cookies[config.sessionCookieName],
    );
  }

  @Post('/textUnits_search')
  async searchTextUnits(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Body()
    body: {
      query: string;
      from?: number;
      size?: number;
      filters?: Record<string, Filter>;
      onlyIDs?: boolean;
      scrollTimeout?: string;
    },
  ) {
    await this.datasets.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.textunits.search({
      datasetSlug,
      filters: {},
      from: 0,
      size: 30,
      onlyIDs: false,
      ...body,
    });
  }

  @Post('/textUnits_scroll')
  async scrollTextUnits(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Body() params: { scrollId: string; onlyIDs?: boolean; scrollTimeout?: string },
  ) {
    await this.datasets.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.textunits.searchScroll(
      params.scrollId,
      params.onlyIDs === undefined ? false : params.onlyIDs,
      params.scrollTimeout || '1m',
    );
  }

  @Post('/textUnits_autocomplete')
  async autocomplete(
    @Request() request: ExpressRequest,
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
    await this.datasets.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.textunits.fieldAutocomplete({
      datasetSlug,
      ...{
        query: '',
        filters: {},
        size: 5,
      },
      ...body,
    });
  }

  @Get('/textUnits_search_tags')
  async searchTags(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Query() search?: string,
  ) {
    await this.datasets.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.textunits.searchTags(datasetSlug, search);
  }

  @Get('/textUnits_similar')
  async similarTextUnits(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Query() textUnitId: string,
    @Query() limit?: number,
  ) {
    await this.datasets.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.textunits.similar(datasetSlug, textUnitId, limit);
  }

  @Get('/textUnits_positions')
  @Produces('text/csv')
  async textUnitsPositions(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
  ): Promise<Readable> {
    const dataset = await this.datasets.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    if (!dataset) throw Boom.notFound(`Dataset ${datasetSlug} not found`);

    this.setHeader('Content-Type', 'text/csv');
    this.setHeader('Content-Disposition', `attachment; filename=${dataset.id}-positions.csv`);
    return this.textunits.positions(dataset.id);
  }
}
