import { Client as ESClient } from '@elastic/elasticsearch';
import { createContext, useContext } from 'react';

export type AppContextType = {
  esClient: ESClient;
};

export const AppContext = createContext(null as unknown as AppContextType);

export function useAppContext() {
  return useContext(AppContext);
}
