import { FC, useEffect, useState } from 'react';
import { Outlet } from 'react-router';
import { useLoaderData } from 'react-router-typesafe';

import { loadPositions } from '../../core/api';
import { DatasetContext, DatasetContextType } from '../../core/context';
import { datasetLoader } from './datasetLoader';

const DatasetRoot: FC = () => {
  const { dataset } = useLoaderData<typeof datasetLoader>();
  const [positionsState, setPositionsState] = useState<DatasetContextType['positionsState']>({
    type: 'loading',
  });

  useEffect(() => {
    loadPositions({ datasetId: dataset.id }).then((positions) => {
      setPositionsState({ type: 'ready', positions });
    });
  }, [dataset.id]);

  return (
    <DatasetContext.Provider value={{ dataset, positionsState }}>
      <Outlet />
    </DatasetContext.Provider>
  );
};

export default DatasetRoot;
