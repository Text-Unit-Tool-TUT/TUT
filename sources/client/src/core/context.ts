import { Facet } from '@ouestware/facets-client';
import { createContext, useCallback, useContext } from 'react';

import { DataSetEs, TextUnitPosition } from '../types';
import { getDatasetLabel } from '../utils/translate';

export type DatasetContextType = {
  dataset: DataSetEs;
  facets: Facet[];
  hoveredItem?: string;
  positionsState:
    | { type: 'loading'; positions?: undefined }
    | { type: 'ready'; positions: Record<string, TextUnitPosition> };
};

export type DataseContextSetter = (
  value: DatasetContextType | ((prev: DatasetContextType) => DatasetContextType),
) => void;

/**
 * Application context.
 */
export const DatasetContext = createContext<{
  context: DatasetContextType;
  setContext: DataseContextSetter;
}>(
  {} as {
    context: DatasetContextType;
    setContext: DataseContextSetter;
  },
);

export function useDatasetContext() {
  const { context, setContext } = useContext(DatasetContext);

  const translate = useCallback(
    (name: 'TextUnit' | 'Document' | 'Source' | 'Collection', plural = false) => {
      return getDatasetLabel(context.dataset, name, plural);
    },
    [context.dataset],
  );

  const setHoveredItem = useCallback(
    (id: string | undefined) => setContext((prev) => ({ ...prev, hoveredItem: id })),
    [setContext],
  );
  return { ...context, translate, setHoveredItem };
}
