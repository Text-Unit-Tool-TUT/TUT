import { createContext, useCallback, useContext } from 'react';

import { DataSetEs, Facet, TextUnitPosition } from '../types';
import { getDatasetLabel } from '../utils/translate';

export type DatasetContextType = {
  dataset: DataSetEs;
  facets: Facet[];
  positionsState:
    | { type: 'loading'; positions?: undefined }
    | { type: 'ready'; positions: Record<string, TextUnitPosition> };
};

export const DatasetContext = createContext(null as unknown as DatasetContextType);

export function useDatasetContext() {
  const context = useContext(DatasetContext);

  const translate = useCallback(
    (name: 'TextUnit' | 'Document' | 'Source' | 'Collection', plural = false) => {
      return getDatasetLabel(context.dataset, name, plural);
    },
    [context.dataset],
  );
  return { ...context, translate };
}
