import { flatMap, map } from 'lodash';
import { FC, useEffect, useMemo, useState } from 'react';
import { Outlet } from 'react-router';
import { useLoaderData } from 'react-router-typesafe';

import { loadPositions } from '../../core/api';
import { DatasetContext, DatasetContextType } from '../../core/context';
import { DataSetEs, Facet, MODEL_TO_DATA_KEYS } from '../../types';
import { datasetLoader } from './datasetLoader';

function getCategoryLabel(dataset: DataSetEs, category: string): string {
  const fixedCaseCategory = category.charAt(0).toLowerCase() + category.slice(1);
  return (
    (dataset[`${fixedCaseCategory}Label` as keyof DataSetEs] as string | undefined) || category
  );
}

const DatasetRoot: FC = () => {
  const { dataset } = useLoaderData<typeof datasetLoader>();
  const facets: Facet[] = useMemo(
    () => [
      {
        type: 'text',
        id: `source.id`,
        label: `${getCategoryLabel(dataset, 'source')}`,
        multiple: true,
      },
      {
        type: 'text',
        id: `collection.id`,
        label: `${getCategoryLabel(dataset, 'collection')}`,
        multiple: true,
      },
      ...flatMap(dataset.extraFieldsSchema, (collection, category) =>
        map(collection, ({ type, multiple }, field) => ({
          type,
          multiple,
          id: `${MODEL_TO_DATA_KEYS[category]}.${field}`,
          label: `${getCategoryLabel(dataset, category)} ${field.replace(/_/g, ' ')}`,
        })),
      ),
    ],
    [dataset],
  );
  const [positionsState, setPositionsState] = useState<DatasetContextType['positionsState']>({
    type: 'loading',
  });

  useEffect(() => {
    loadPositions({ datasetId: dataset.id })
      .then((positions) => {
        setPositionsState({ type: 'ready', positions });
      })
      .catch(() => setPositionsState({ type: 'ready', positions: {} }));
  }, [dataset.id]);

  return (
    <DatasetContext.Provider value={{ dataset, positionsState, facets }}>
      <Outlet />
    </DatasetContext.Provider>
  );
};

export default DatasetRoot;
