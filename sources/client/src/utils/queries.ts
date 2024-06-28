import { forEach, isEmpty, keyBy } from 'lodash';

import {
  BoundingBoxFilter,
  ContentFilter,
  Facet,
  FilterState,
  FiltersCollections,
  NumberFilter,
  TextFilter,
} from '../types';

export const SEARCH_QUERY_KEY = 'q';
export const SEPARATOR = '-';

export function searchToState(query: URLSearchParams, facets: Facet[]): FilterState {
  const filters: FiltersCollections = {};
  const res: FilterState = {};
  const facetsIndex = keyBy(facets, 'id');

  query.forEach((value, key) => {
    if (key === SEARCH_QUERY_KEY) {
      res.query = value;
      return;
    }

    const [facetId, attribute] = key.split(SEPARATOR);
    const facet = facetsIndex[facetId] || {};
    switch (facet.type) {
      case 'number':
      case 'date':
        if (attribute === 'min' || attribute === 'max') {
          filters[facetId] = filters[facetId] || { type: facet.type };
          (filters[facetId] as NumberFilter)[attribute as 'min' | 'max'] = +value;
        }
        break;
      case 'content':
        if (attribute === 'query') {
          filters[facetId] = filters[facetId] || { type: 'content' };
          (filters[facetId] as ContentFilter).query = value;
        }
        break;
      case 'text':
        if (attribute === 'values') {
          filters[facetId] = filters[facetId] || { type: 'text', values: [] };
          (filters[facetId] as TextFilter).values.push(value);
        }
        break;
      case 'boundingBox':
        filters[facetId] = filters[facetId] || {
          type: 'boundingBox',
          topLeft: [],
          bottomRight: [],
        };
        if (attribute === 'tllat') (filters[facetId] as BoundingBoxFilter).topLeft[0] = +value;
        if (attribute === 'tllon') (filters[facetId] as BoundingBoxFilter).topLeft[1] = +value;
        if (attribute === 'brlat') (filters[facetId] as BoundingBoxFilter).bottomRight[0] = +value;
        if (attribute === 'brlon') (filters[facetId] as BoundingBoxFilter).bottomRight[1] = +value;
        break;
    }
  });

  return !isEmpty(filters) ? { ...res, filters } : res;
}

export function stateToSearch(state: FilterState): URLSearchParams {
  const res = new URLSearchParams();

  if (state.query) res.append(SEARCH_QUERY_KEY, state.query);

  forEach(state.filters || {}, (filter, field) => {
    switch (filter.type) {
      case 'number':
      case 'date':
        if (typeof filter.min === 'number') res.append(`${field}${SEPARATOR}min`, filter.min + '');
        if (typeof filter.max === 'number') res.append(`${field}${SEPARATOR}max`, filter.max + '');
        break;
      case 'content':
        if (filter.query) res.append(`${field}${SEPARATOR}query`, filter.query);
        break;
      case 'text':
        if (filter.values.length)
          filter.values.forEach((value) => res.append(`${field}${SEPARATOR}values`, value));
        break;
      case 'boundingBox':
        res.append(`${field}${SEPARATOR}tllat`, filter.topLeft[0] + '');
        res.append(`${field}${SEPARATOR}tllon`, filter.topLeft[1] + '');
        res.append(`${field}${SEPARATOR}brlat`, filter.bottomRight[0] + '');
        res.append(`${field}${SEPARATOR}brlon`, filter.bottomRight[1] + '');
        break;
    }
  });

  return res;
}
