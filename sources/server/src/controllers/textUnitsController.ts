import Boom from '@hapi/boom';
import { Request as ExpressRequest } from 'express';
import { Readable } from 'stream';
import { Body, Controller, Get, Path, Post, Produces, Query, Request, Route } from 'tsoa';

import config from '../config';
import { DatasetsService } from '../services/data/datasetsService';
import { TextUnitsService } from '../services/data/textUnitsService';
import { Filter, TextUnitEs } from '../types';

@Route('api/datasets/{datasetSlug}')
export class TextUnitsController extends Controller {
  tus = new TextUnitsService();
  dataset = new DatasetsService();

  @Get('/textUnits/{textUnitId}')
  @Produces('text/csv')
  async get(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Path() textUnitId: string,
  ): Promise<TextUnitEs> {
    await this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.tus.get(datasetSlug, textUnitId);
  }

  @Post('/textUnits/{textUnitId}/tags')
  async updateTags(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Path() textUnitId: string,
    @Body() body: { tags: string[] },
  ) {
    await this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.tus.updateTags(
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
    },
  ) {
    await this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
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
    await this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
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

  @Get('/textUnits_search_tags')
  async searchTags(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Query() search?: string,
  ) {
    await this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.tus.searchTags(datasetSlug, search);
  }

  @Get('/textUnits_similar')
  async similarTextUnits(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
    @Query() textUnitId: string,
    @Query() limit?: number,
  ) {
    await this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    return this.tus.similar(datasetSlug, textUnitId, limit);
  }

  @Get('/textUnits_positions')
  @Produces('text/csv')
  async textUnitsPositions(
    @Request() request: ExpressRequest,
    @Path() datasetSlug: string,
  ): Promise<Readable> {
    const dataset = await this.dataset.getAndcheckDatasetAclBySlug(
      datasetSlug,
      request.cookies[config.sessionCookieName],
    );
    if (!dataset) throw Boom.notFound(`Dataset ${datasetSlug} not found`);

    this.setHeader('Content-Type', 'text/csv');
    this.setHeader('Content-Disposition', `attachment; filename=${dataset.id}-positions.csv`);
    return this.tus.positions(dataset.id);
  }
}
