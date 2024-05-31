import { AggregationsTermsAggregateBase } from '@elastic/elasticsearch/lib/api/types';
import { createReadStream } from 'fs';
import { isEmpty, map } from 'lodash';
import { Readable } from 'stream';

import { client } from '../lib/elastic';
import { Filter, TextUnitEs } from '../types';
import { filtersToESQuery, getESIncludeRegexp } from '../utils/filtering';

export class TextUnitsService {
  public async search<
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
    } = await client.search<TextUnitEs>({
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

  public async autocomplete({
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

    const { aggregations } = await client.search<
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

  public async similar(datasetSlug: string, textUnitId: string, limit: number = 5) {
    const index = `${datasetSlug}_textunit`;
    const textUnit = await client.get<TextUnitEs>({ index, id: textUnitId });
    if (textUnit.found && textUnit._source) {
      const {
        hits: { hits, total },
      } = await client.search<TextUnitEs>({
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
    //TODO: throw an Error as 404
    else return { total: 0, results: [] };
  }

  public async positions(datasetId: string): Promise<Readable> {
    // /!\ file name defined by python script in admin/core/services/embeddings/reduction.py
    return createReadStream(`${process.env.DATA_FOLDER}/file/${datasetId}/textUnitsPositions.csv`);
  }
}
