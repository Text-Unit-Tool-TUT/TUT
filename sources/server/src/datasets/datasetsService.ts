import { errors } from '@elastic/elasticsearch';

import { client } from '../lib/elastic';
import { DataSetEs } from '../types';

export class DatasetsService {
  elastic = client;

  async get(datasetId: string): Promise<DataSetEs | null> {
    try {
      const res = await client.get<DataSetEs>({ index: 'dataset', id: datasetId });
      if (!res || !res._source) return null;
      return res._source;
    } catch (e) {
      // if the error is a 404, it means the indexed is not created, so we retun an empty result
      if (e instanceof errors.ResponseError && e.meta.statusCode === 404) {
        return null;
      }
      throw e;
    }
  }

  async getBySlug(datasetSlug: string): Promise<DataSetEs | null> {
    try {
      const res = await this.elastic.search<DataSetEs>({
        index: 'dataset',
        size: 1,
        query: {
          term: {
            slug: {
              value: datasetSlug,
            },
          },
        },
      });

      if (!res.hits.hits.length) return null;

      return res.hits.hits[0]._source as DataSetEs;
    } catch (e) {
      // if the error is a 404, it means the indexed is not created, so we retun an empty result
      if (e instanceof errors.ResponseError && e.meta.statusCode === 404) {
        return null;
      }
      throw e;
    }
  }

  async getAll(): Promise<DataSetEs[]> {
    try {
      const res = await this.elastic.search<DataSetEs>({ index: 'dataset', size: 9999 });
      return res.hits.hits.map((h) => h._source as DataSetEs);
    } catch (e) {
      // if the error is a 404, it means the indexed is not created, so we retun an empty result
      if (e instanceof errors.ResponseError && e.meta.statusCode === 404) {
        return [];
      }
      throw e;
    }
  }
}
