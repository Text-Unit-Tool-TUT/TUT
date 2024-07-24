import { flatMap, map, sortBy } from 'lodash';
import { FC, useEffect, useMemo, useState } from 'react';
import { Outlet } from 'react-router';
import { useLoaderData } from 'react-router-typesafe';

import { loadPositions } from '../../core/api';
import { DatasetContext, DatasetContextType } from '../../core/context';
import { Facet, MODEL_TO_DATA_KEYS } from '../../types';
import { getDatasetLabel } from '../../utils/translate';
import { datasetLoader } from './datasetLoader';

const DatasetLayout: FC = () => {
  const { dataset } = useLoaderData<typeof datasetLoader>();
  const facets: Facet[] = useMemo(
    () =>
      sortBy(
        [
          {
            type: 'text',
            id: `tags`,
            label: `${getDatasetLabel(dataset, 'TextUnit')} tags`,
            multiple: true,
          },
          {
            type: 'text',
            id: `source.id`,
            label: `${getDatasetLabel(dataset, 'Source')}`,
            multiple: true,
          },
          {
            type: 'text',
            id: `collection.id`,
            label: `${getDatasetLabel(dataset, 'Collection')}`,
            multiple: true,
          },
          ...flatMap(dataset.extraFieldsSchema, (collection, category) =>
            map(collection, ({ type, multiple }, field) => ({
              type,
              multiple,
              id: `${MODEL_TO_DATA_KEYS[category]}.${field}`,
              label: `${getDatasetLabel(dataset, category)} ${field.replace(/_/g, ' ')}`,
            })),
          ),
        ],
        'label',
      ),
    [dataset],
  );
  const [positionsState, setPositionsState] = useState<DatasetContextType['positionsState']>({
    type: 'loading',
  });

  useEffect(() => {
    loadPositions({ datasetSlug: dataset.slug })
      .then((positions) => {
        setPositionsState({ type: 'ready', positions });
      })
      .catch(() => setPositionsState({ type: 'ready', positions: {} }));
  }, [dataset.slug]);

  return (
    <DatasetContext.Provider value={{ dataset, positionsState, facets }}>
      <Outlet />
    </DatasetContext.Provider>
  );
};

export default DatasetLayout;
