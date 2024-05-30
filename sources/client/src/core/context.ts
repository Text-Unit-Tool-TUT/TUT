import { createContext, useContext } from 'react';

import { DataSetEs, Facet, TextUnitPosition } from '../types';

export type DatasetContextType = {
  dataset: DataSetEs;
  facets: Facet[];
  positionsState:
    | { type: 'loading'; positions?: undefined }
    | { type: 'ready'; positions: Record<string, TextUnitPosition> };
};

export const DatasetContext = createContext(null as unknown as DatasetContextType);

export function useDatasetContext() {
  return useContext(DatasetContext);
}
