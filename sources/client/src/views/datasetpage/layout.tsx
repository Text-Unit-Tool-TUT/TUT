import { Facet } from '@ouestware/facets-client';
import { flatMap, map, sortBy } from 'lodash';
import { FC, useEffect, useMemo, useState } from 'react';
import { Outlet } from 'react-router';
import { useLoaderData } from 'react-router-typesafe';

import { loadPositions } from '../../core/api';
import { DatasetContext, DatasetContextType } from '../../core/context';
import { DataSetEs, ExtraFieldType, MODEL_TO_DATA_KEYS } from '../../types';
import { getDatasetLabel } from '../../utils/translate';
import { datasetLoader } from './datasetLoader';

function extrafieldToFacetId(field: string, category: string) {
  return MODEL_TO_DATA_KEYS[category] ? `${MODEL_TO_DATA_KEYS[category]}.${field}` : field;
}

function extrafieldToFacet(
  dataset: DataSetEs,
  type: ExtraFieldType,
  field: string,
  category: string,
): Facet {
  switch (type) {
    case 'text':
      return {
        type: 'keywords',
        isMulti: true,
        id: extrafieldToFacetId(field, category),
        label: `${getDatasetLabel(dataset, category)} ${field.replace(/_/g, ' ')}`,
        autocomplete: true,
        histogram: true,
      };
    case 'content':
      return {
        type: 'content',
        id: extrafieldToFacetId(field, category),
        label: `${getDatasetLabel(dataset, category)} ${field.replace(/_/g, ' ')}`,
      };
    case 'date':
      return {
        type: 'date',
        id: extrafieldToFacetId(field, category),
        label: `${getDatasetLabel(dataset, category)} ${field.replace(/_/g, ' ')}`,
      };
    case 'float':
    case 'integer':
      return {
        type: 'number',
        id: extrafieldToFacetId(field, category),
        label: `${getDatasetLabel(dataset, category)} ${field.replace(/_/g, ' ')}`,
      };
    default:
      return {
        type: 'keywords',
        isMulti: true,
        id: extrafieldToFacetId(field, category),
        label: `${getDatasetLabel(dataset, category)} ${field.replace(/_/g, ' ')}`,
        autocomplete: true,
      };
  }
}
const DatasetLayout: FC = () => {
  const { dataset } = useLoaderData<typeof datasetLoader>();
  const facets: Facet[] = useMemo(
    () =>
      sortBy(
        [
          {
            type: 'keywords',
            id: `tags`,
            label: `${getDatasetLabel(dataset, 'TextUnit')} tags`,
            isMulti: true,
            autocomplete: true,
            histogram: true,
          },
          {
            type: 'keywords',
            id: `source.id`,
            label: `${getDatasetLabel(dataset, 'Source')}`,
            isMulti: true,
            autocomplete: true,
            histogram: true,
          },
          {
            type: 'keywords',
            id: `collection.id`,
            label: `${getDatasetLabel(dataset, 'Collection')}`,
            isMulti: true,
            autocomplete: true,
            histogram: true,
          },
          ...flatMap(dataset.extraFieldsSchema, (collection, category) =>
            map(collection, ({ type }, field) => extrafieldToFacet(dataset, type, field, category)),
          ),
        ],
        'label',
      ),
    [dataset],
  );
  const [context, setContext] = useState<DatasetContextType>({
    dataset,
    positionsState: { type: 'loading' },
    facets,
  });

  useEffect(() => {
    loadPositions({ datasetSlug: dataset.slug })
      .then((positions) => {
        setContext((prev) => ({ ...prev, positionsState: { type: 'ready', positions } }));
      })
      .catch(() =>
        setContext((prev) => ({ ...prev, positionsState: { type: 'ready', positions: {} } })),
      );
  }, [dataset.slug]);

  return (
    <DatasetContext.Provider value={{ context, setContext }}>
      <Outlet />
    </DatasetContext.Provider>
  );
};

export default DatasetLayout;
