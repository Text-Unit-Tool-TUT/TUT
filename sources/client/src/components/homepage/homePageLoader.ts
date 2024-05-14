import { loadDatasets } from '../../core/api';
import { DataLoader } from '../../types';
import { HomePagePayload } from './types';

export const homePageLoader: DataLoader<object, HomePagePayload> = async () => {
  return { datasets: await loadDatasets() };
};
