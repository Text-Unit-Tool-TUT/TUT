import { QueryDslQueryContainer, SearchRequest } from '@elastic/elasticsearch/lib/api/types';
import { Filter } from '@ouestware/facets';
import { forEach, isEmpty } from 'lodash';

/**
 * Generates the elasticsearch query based on the search query and filters.
 * This is useful for facets search engine.
 *
 * Here is an example of code that uses this function:
 * In this example, the `this.client` is an instance of the `Client` class from the `@elastic/elasticsearch` package.
 * ```ts
 * function doSearch(index: string, query: string, filters: Record<string, Filter>, scrollTimeout?:string) {
 *   const filtersQuery = facetsSearchQuery(query, filters);
 *   const { hits, _scroll_id } = await this.client.search<Source>({
 *     index,
 *     track_total_hits: true,
 *     { query: filtersQuery },
 *     ...(scrollTimeout ? { scroll: scrollTimeout } : {}),
 *   });
 *   return {
 *     total: (typeof hits.total === 'number' ? hits.total : hits.total?.value) ?? hits.hits.length,
 *     results: hits.hits.map((hit) => hit._source),
 *     scrollId: _scroll_id,
 *   };
 * ```
 *
 * @param query The query string to search
 * @param filters Record of filters to apply
 * @returns An elasticsearch SearchRequest query
 */
export function facetsSearchQuery(
  query = '',
  filters: Record<string, Filter> = {},
): QueryDslQueryContainer {
  const queries: QueryDslQueryContainer[] = [];

  if (query)
    queries.push({
      query_string: {
        query,
      },
    });

  forEach(filters, (filter, field) => {
    switch (filter.type) {
      case 'number':
      case 'date':
        if ('min' in filter || 'max' in filter) {
          queries.push({
            range: {
              [field]: {
                ...('min' in filter ? { gte: filter.min } : {}),
                ...('max' in filter ? { lte: filter.max } : {}),
              },
            },
          });
        }
        break;
      case 'content':
        if (filter.query) {
          queries.push({
            query_string: {
              query: filter.query,
              fields: [field],
            },
          });
        }
        break;
      case 'keywords':
        if (filter.values.length) {
          queries.push({
            terms: {
              [field]: filter.values,
            },
          });
        }
        break;
      case 'boolean':
        queries.push({
          term: {
            [field]: filter.value,
          },
        });
        break;
      case 'boundingBox': {
        const [minX, minY] = filter.topLeft;
        const [maxX, maxY] = filter.bottomRight;
        queries.push({
          geo_bounding_box: {
            [field]: {
              top_left: [Math.min(minX, maxX), Math.max(minY, maxY)],
              bottom_right: [Math.max(minX, maxX), Math.min(minY, maxY)],
            },
          },
        });
        break;
      }
    }
  });

  return queries.length === 0
    ? {}
    : queries.length === 1
      ? queries[0]
      : {
          bool: {
            must: queries,
          },
        };
}

/**
 * Function that generate a regexp pattern to match items that includes the query in case-insensitive.
 */
export function getIncludeRegexp(query: string): string {
  return (
    '.*' + [...query.toLowerCase()].map((char) => `[${char}${char.toUpperCase()}]`).join('') + '.*'
  );
}

/**
 * Generate the autocomplete elastic search query for a facet's field.
 *
 * Here is an example of code that uses this function:
 * In this example, the `this.client` is an instance of the `Client` class from the `@elastic/elasticsearch` package.
 * ```ts
 * function doAutocomplete(
 *  index: string,
 *  query: string,
 *  filters: Record<string, Filter>,
 *  field: string,
 *  includes = "",
 * ) {
 *   const query = facetAutocompleteQuery(query, filters, field, includes);
 *   const { aggregations } = await this.client.search<
 *    unknown,
 *    { autocomplete: AggregationsTermsAggregateBase<EsAggregationItem>; total: AggregationsCardinalityAggregate}
 *  >({...query, index});
 *  const terms = aggregations?.autocomplete.buckets || [];
 *  return {
 *    values: Array.isArray(terms)
 *      ? terms.map(({ key, doc_count }) => ({ value: key, count: doc_count }))
 *      : map(terms, ({ key, doc_count }) => ({ value: key, count: doc_count })),
 *    total: aggregations?.total.value || 0,
 *  };
 * }
 * ```
 *
 * @param query The query string to search
 * @param filters Record of filters to apply
 * @param field Name of the facet field (ie. a key of filters)
 * @param includes Search value for the field (ie. the value that results must include)
 * @param size Number of results to return
 * @returns An elasticsearch SearchRequest query to compute values for the facet field
 */
export function facetAutocompleteQuery(
  query = '',
  filters: Record<string, Filter> = {},
  field: string,
  includes = '',
  size = 10,
): SearchRequest {
  const filtersQuery = facetsSearchQuery(query, filters);
  return {
    size: 0,
    _source: false,
    ...(!isEmpty(filtersQuery)
      ? {
          query: {
            bool: {
              must: [filtersQuery, { regexp: { [field]: getIncludeRegexp(includes) } }],
            },
          },
        }
      : { query: { regexp: { [field]: getIncludeRegexp(includes) } } }),
    aggs: {
      autocomplete: {
        terms: {
          field,
          size,
        },
      },
      total: {
        cardinality: { field },
      },
    },
  };
}
