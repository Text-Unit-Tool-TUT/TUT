import { QueryDslQueryContainer } from '@elastic/elasticsearch/lib/api/types';
import { forEach } from 'lodash';

import { Filter } from '../types';

export function filtersToESQuery(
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
      case 'text':
        if (filter.values.length) {
          queries.push({
            terms: {
              [field]: filter.values,
            },
          });
        }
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

export function getESIncludeRegexp(query?: string): string {
  return (
    '.*' +
    [...(query || '').toLowerCase()].map((char) => `[${char}${char.toUpperCase()}]`).join('') +
    '.*'
  );
}
