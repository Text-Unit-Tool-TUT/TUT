import { client } from '../lib/elastic';
import { DataSetEs } from '../types';

export class DatasetsService {
  public async get(datasetId: string): Promise<DataSetEs | null> {
    const res = await client.get<DataSetEs>({ index: 'dataset', id: datasetId });

    if (!res || !res._source) return null;

    return res._source;
  }

  public async getAll(): Promise<DataSetEs[]> {
    //TODO: add limit from?
    const res = await client.search<DataSetEs>({ index: 'dataset', size: 9999 });
    return res.hits.hits.map((h) => h._source as DataSetEs);
  }
}
