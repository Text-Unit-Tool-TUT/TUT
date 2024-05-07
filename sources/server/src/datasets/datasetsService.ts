import { client } from '../lib/postgres';
import { Dataset } from '../types';

export class DatasetsService {
  public async get(dataset: string): Promise<Dataset | null> {
    const {
      rows: [res],
    } = await client.query<Dataset>('SELECT * FROM "DataSet" WHERE slug = $1', [dataset]);

    if (!res) return null;

    return res;
  }

  public async getAll(): Promise<Dataset[]> {
    const { rows } = await client.query<Dataset>('SELECT * FROM "DataSet"');

    return rows;
  }
}
