import { FC, Fragment, ReactNode } from 'react';

import {
  ContentFilter,
  DateFilter,
  Facet,
  Filter,
  FilterState,
  FiltersCollections,
  NumberFilter,
  TextFilter,
} from '../../types';
import { ContentFacet } from './facets/ContentFacet';
import { DateFacet } from './facets/DateFacet';
import { NumberFacet } from './facets/NumberFacet';
import { TextFacet } from './facets/TextFacet';

const Facets: FC<{
  facets: Facet[];
  filterState: FilterState;
  onChange(newFilters: FiltersCollections): void;
}> = ({ facets, onChange, filterState }) => {
  return (
    <>
      {facets.map((facet) => {
        let filter: Filter | undefined = (filterState.filters || {})[facet.id];
        if (filter && filter.type !== facet.type) filter = undefined;

        let facetComponent: ReactNode;

        switch (facet.type) {
          case 'number': {
            const numberFilter = filter as NumberFilter | undefined;
            facetComponent = (
              <NumberFacet
                id={facet.id}
                min={numberFilter?.min}
                max={numberFilter?.max}
                onChange={(newFilter) =>
                  onChange({
                    ...filterState.filters,
                    [facet.id]: {
                      type: 'number',
                      ...newFilter,
                    },
                  })
                }
              />
            );
            break;
          }
          case 'date': {
            const dateFilter = filter as DateFilter | undefined;
            facetComponent = (
              <DateFacet
                id={facet.id}
                min={dateFilter?.min}
                max={dateFilter?.max}
                onChange={(newFilter) =>
                  onChange({
                    ...filterState.filters,
                    [facet.id]: {
                      type: 'date',
                      ...newFilter,
                    },
                  })
                }
              />
            );
            break;
          }
          case 'text': {
            const textFilter = filter as TextFilter | undefined;
            facetComponent = (
              <TextFacet
                field={facet.id}
                values={textFilter?.values}
                filterState={filterState}
                onChange={(newFilter) => {
                  onChange({
                    ...filterState.filters,
                    [facet.id]: {
                      type: 'text',
                      values: newFilter.values || [],
                    },
                  });
                }}
              />
            );
            break;
          }
          default:
          case 'content': {
            const contentFilter = filter as ContentFilter | undefined;
            facetComponent = (
              <ContentFacet
                id={facet.id}
                query={contentFilter?.query}
                onChange={(newFilter) =>
                  onChange({
                    ...filterState.filters,
                    [facet.id]: {
                      type: 'content',
                      query: newFilter.query || '',
                    },
                  })
                }
              />
            );
            break;
          }
        }

        return (
          <Fragment key={facet.id}>
            <h3 className="fs-5 mt-3">{facet.label}</h3>
            {facetComponent}
          </Fragment>
        );
      })}
    </>
  );
};

export default Facets;
