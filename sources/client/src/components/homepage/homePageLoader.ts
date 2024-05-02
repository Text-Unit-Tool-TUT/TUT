import { loadDatasets } from '../../core/elastic';
import { DataLoader } from '../../types';
import { HomePagePayload } from './types';

export const homePageLoader: DataLoader<object, HomePagePayload> = async ({ esClient }) => {
  return { datasets: await loadDatasets(esClient) };
};
