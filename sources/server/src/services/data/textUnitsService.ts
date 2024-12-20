import { errors } from '@elastic/elasticsearch';
import {
  AggregationsCardinalityAggregate,
  AggregationsTermsAggregateBase,
} from '@elastic/elasticsearch/lib/api/types';
import Boom from '@hapi/boom';
import { Filter } from '@ouestware/facets';
import {
  facetAutocompleteQuery,
  facetsSearchQuery,
  getIncludeRegexp,
} from '@ouestware/facets-server';
import fs, { createReadStream } from 'fs';
import { isEmpty, map, sortBy } from 'lodash';
import { Readable } from 'stream';

import config from '../../config';
import { EsAggreagationItem, TextUnitEs } from '../../types';
import { client } from '../elastic';
import { gql, graphql } from '../graphql';

export class TextUnitsService {
  elastic = client;
  graphql = graphql;

  async get(datasetSlug: string, id: string): Promise<TextUnitEs> {
    try {
      const res = await client.get<TextUnitEs>({ index: `tut_${datasetSlug}_textunit`, id });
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
    scrollTimeout,
  }: {
    datasetSlug: string;
    query?: string;
    filters: Record<string, Filter>;
    from?: number;
    size?: number;
    onlyIDs: T['onlyIDs'];
    scrollTimeout?: string;
  }): Promise<{ total: number; results: T['returnType'][]; scrollId?: string }> {
    const filtersQuery = facetsSearchQuery(query, filters);
    const { hits, _scroll_id } = await this.elastic.search<TextUnitEs>({
      index: `tut_${datasetSlug}_textunit`,
      from,
      size,
      _source: !onlyIDs,
      track_total_hits: true,
      ...(!isEmpty(filtersQuery) ? { query: filtersQuery } : {}),
      ...(scrollTimeout ? { scroll: scrollTimeout } : {}),
    });
    return {
      total: (typeof hits.total === 'number' ? hits.total : hits.total?.value) ?? hits.hits.length,
      results: onlyIDs
        ? hits.hits.map((hit) => hit._id)
        : hits.hits.map((hit) => hit._source as TextUnitEs),
      scrollId: _scroll_id,
    };
  }

  async searchScroll<
    T extends { onlyIDs: true; returnType: string } | { onlyIDs: false; returnType: TextUnitEs },
  >(
    scrollId: string,
    onlyIDs: T['onlyIDs'],
    scrollTimeout: string,
  ): Promise<{ total: number; results: T['returnType'][]; scrollId?: string }> {
    const { hits, _scroll_id } = await this.elastic.scroll<TextUnitEs>({
      scroll_id: scrollId,
      scroll: scrollTimeout,
    });
    console.log(hits);
    return {
      scrollId: _scroll_id,
      total: (typeof hits.total === 'number' ? hits.total : hits.total?.value) ?? hits.hits.length,
      results: onlyIDs
        ? hits.hits.map((hit) => hit._id)
        : hits.hits.map((hit) => hit._source as TextUnitEs),
    };
  }

  async fieldAutocomplete({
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
  }): Promise<{ values: { value: string; count: number }[]; total: number }> {
    const request = facetAutocompleteQuery(query, filters, field, includes, size);
    const { aggregations } = await this.elastic.search<
      unknown,
      {
        autocomplete: AggregationsTermsAggregateBase<EsAggreagationItem>;
        total: AggregationsCardinalityAggregate;
      }
    >({
      ...request,
      index: `tut_${datasetSlug}_textunit`,
    });
    const terms = aggregations?.autocomplete.buckets || [];
    return {
      values: Array.isArray(terms)
        ? terms.map(({ key, doc_count }) => ({ value: key, count: doc_count }))
        : map(terms, ({ key, doc_count }) => ({ value: key, count: doc_count })),
      total: aggregations?.total.value || 0,
    };
  }

  async similar(datasetSlug: string, textUnitId: string, limit: number = 5) {
    const index = `tut_${datasetSlug}_textunit`;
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
                    term: { [`document.id`]: textUnit._source.document.id },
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

  /**
   * Search for tags on textunits dataset
   */
  async searchTags(datasetSlug: string, search?: string): Promise<string[]> {
    const response = await this.elastic.search<
      TextUnitEs,
      { tags: AggregationsTermsAggregateBase<EsAggreagationItem> }
    >({
      index: `tut_${datasetSlug}_textunit`,
      size: 0,
      aggs: {
        tags: {
          terms: {
            field: 'tags',
            size: 10,
            ...(search ? { include: `.*${getIncludeRegexp(search)}.*` } : {}),
          },
        },
      },
    });
    if (!response.aggregations?.tags) return [];
    const tags = sortBy(
      response.aggregations.tags.buckets as EsAggreagationItem[],
      (item: EsAggreagationItem) => -1 * item.doc_count,
    ).map((i: EsAggreagationItem) => i.key);
    return tags;
  }

  /**
   * Update the tags for the given textunits.
   * You must provide the full list of tags, it's not a delta.
   * So if you want to delete all tags, you can give `[]`
   */
  async updateTags(
    datasetSlug: string,
    textUnitId: string,
    tags: string[],
    authorizationHeader?: string,
  ): Promise<string[]> {
    const document = gql`
      mutation Update${datasetSlug}_TextUnit(
        $where: ${datasetSlug}_TextUnitWhereUniqueInput!
        $data: ${datasetSlug}_TextUnitUpdateInput!
      ) {
        update${datasetSlug}_TextUnit(where: $where, data: $data) {
          tags
        }
      }
    `;
    console.log('******', authorizationHeader);
    const resp = await this.graphql.mutation(
      document,
      {
        where: { id: textUnitId },
        data: { tags },
      },
      { fetchOptions: { headers: { Authorization: `${authorizationHeader}` } } },
    );
    if (resp.error) {
      if (resp.error.graphQLErrors.find((e) => e.extensions.code === 'KS_ACCESS_DENIED'))
        throw Boom.unauthorized(resp.error.message);
      throw new Error(resp.error.message);
    }
    return tags;
  }
}
