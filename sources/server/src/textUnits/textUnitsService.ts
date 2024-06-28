import { errors } from '@elastic/elasticsearch';
import { AggregationsTermsAggregateBase } from '@elastic/elasticsearch/lib/api/types';
import Boom from '@hapi/boom';
import fs, { createReadStream } from 'fs';
import { isEmpty, map } from 'lodash';
import { Readable } from 'stream';

import config from '../lib/config';
import { client } from '../lib/elastic';
import { Filter, TextUnitEs } from '../types';
import { filtersToESQuery, getESIncludeRegexp } from '../utils/filtering';

export class TextUnitsService {
  elastic = client;

  async get(datasetSlug: string, id: string): Promise<TextUnitEs> {
    try {
      const res = await client.get<TextUnitEs>({ index: `${datasetSlug}_textunit`, id });
      if (!res || !res._source)
        throw Boom.notFound(`TextUnit ${id} not found in dataset ${datasetSlug}`);
      return res._source;
    } catch (e) {
      if (e instanceof errors.ResponseError && e.meta.statusCode === 404) {
        throw Boom.notFound(`TextUnit ${id} not found in dataset ${datasetSlug}`);
      }
      throw e;
    }
  }

  async search<
    T extends { onlyIDs: true; returnType: string } | { onlyIDs: false; returnType: TextUnitEs },
  >({
    datasetSlug,
    query,
    filters = {},
    from = 0,
    size = 30,
    onlyIDs,
  }: {
    datasetSlug: string;
    query?: string;
    filters: Record<string, Filter>;
    from?: number;
    size?: number;
    onlyIDs: T['onlyIDs'];
  }): Promise<{ total: number; results: T['returnType'][] }> {
    const filtersQuery = filtersToESQuery(query, filters);

    const {
      hits: { hits, total },
    } = await this.elastic.search<TextUnitEs>({
      index: `${datasetSlug}_textunit`,
      from,
      size,
      _source: !onlyIDs,
      ...(!isEmpty(filtersQuery) ? { query: filtersQuery } : {}),
    });

    return {
      total: (typeof total === 'number' ? total : total?.value) ?? hits.length,
      results: onlyIDs ? hits.map((hit) => hit._id) : hits.map((hit) => hit._source as TextUnitEs),
    };
  }

  async autocomplete({
    includes,
    field,
    datasetSlug,
    query,
    filters = {},
    size = 5,
  }: {
    includes?: string;
    field: string;
    datasetSlug: string;
    query?: string;
    filters: Record<string, Filter>;
    size?: number;
  }): Promise<{ value: string; count: number }[]> {
    const filtersQuery = filtersToESQuery(query, filters);

    const { aggregations } = await this.elastic.search<
      TextUnitEs,
      { autocomplete: AggregationsTermsAggregateBase<{ key: string; doc_count: number }> }
    >({
      index: `${datasetSlug}_textunit`,
      size: 0,
      _source: false,
      ...(!isEmpty(filtersQuery) ? { query: filtersQuery } : {}),
      aggs: {
        autocomplete: {
          terms: {
            field,
            size,
            ...(includes ? { include: `.*${getESIncludeRegexp(includes)}.*` } : {}),
          },
        },
      },
    });

    const agg = aggregations?.autocomplete;
    if (!agg) throw new Error('autocomplete: no aggregation "autocomplete" was found in ES return');

    return Array.isArray(agg.buckets)
      ? agg.buckets.map(({ key, doc_count }) => ({ value: key, count: doc_count }))
      : map(agg.buckets, ({ key, doc_count }) => ({ value: key, count: doc_count }));
  }

  async similar(datasetSlug: string, textUnitId: string, limit: number = 5) {
    const index = `${datasetSlug}_textunit`;
    const textUnit = await this.elastic.get<TextUnitEs>({ index, id: textUnitId });
    if (textUnit.found) {
      if (textUnit._source && textUnit._source.vector) {
        const {
          hits: { hits, total },
        } = await this.elastic.search<TextUnitEs>({
          index,
          knn: {
            field: 'vector',
            query_vector: textUnit._source.vector,
            k: limit,
            num_candidates: 100,
            filter: {
              bool: {
                must_not: [
                  {
                    ids: {
                      values: [textUnitId],
                    },
                  },
                ],
              },
            },
          },
        });

        return {
          total: (typeof total === 'number' ? total : total?.value) ?? hits.length,
          results: hits.map((hit) => hit._source as TextUnitEs),
        };
      }
      return {
        total: 0,
        results: [],
      };
    }
    throw Boom.notFound(`TextUnit ${textUnitId} not found`);
  }

  async positions(datasetId: string): Promise<Readable> {
    const filepath = `${config.dataFolder}/file/${datasetId}/textUnitsPositions.csv`;
    if (!fs.existsSync(filepath))
      throw Boom.notFound(`Position file for dataset ${datasetId} not found`);

    // /!\ file name defined by python script in admin/core/services/embeddings/reduction.py
    return createReadStream(`${config.dataFolder}/file/${datasetId}/textUnitsPositions.csv`);
  }
}
