import { createReadStream } from 'fs';
import { isEmpty } from 'lodash';
import { Readable } from 'stream';

import { client } from '../lib/elastic';
import { Filter, TextUnitEs } from '../types';
import { filtersToESQuery } from '../utils/filtering';

export class TextUnitsService {
  public async search<
    T extends { onlyIDs: true; returnType: string } | { onlyIDs: false; returnType: TextUnitEs },
  >({
    datasetSlug,
    query,
    filters = {},
    from = 0,
    size = 30,
    onlyIDs,
  }: {
    datasetSlug: string;
    query: string;
    filters: Record<string, Filter>;
    from?: number;
    size?: number;
    onlyIDs: T['onlyIDs'];
  }): Promise<{ total: number; results: T['returnType'][] }> {
    const filtersQuery = filtersToESQuery(filters);

    const {
      hits: { hits, total },
    } = await client.search<TextUnitEs>({
      index: `${datasetSlug}_textunit`,
      from,
      size,
      q: query,
      _source: !onlyIDs,
      ...(!isEmpty(filtersQuery) ? { query: filtersQuery } : {}),
    });

    return {
      total: (typeof total === 'number' ? total : total?.value) ?? hits.length,
      results: onlyIDs ? hits.map((hit) => hit._id) : hits.map((hit) => hit._source as TextUnitEs),
    };
  }

  public async similar(datasetSlug: string, textUnitId: string, limit: number = 5) {
    const index = `${datasetSlug}_textunit`;
    const textUnit = await client.get<TextUnitEs>({ index, id: textUnitId });
    if (textUnit.found && textUnit._source) {
      const {
        hits: { hits, total },
      } = await client.search<TextUnitEs>({
        index,
        knn: {
          field: 'vector',
          query_vector: textUnit._source.vector,
          k: limit,
          num_candidates: 100,
          filter: {
            bool: {
              must_not: [
                {
                  ids: {
                    values: [textUnitId],
                  },
                },
              ],
            },
          },
        },
      });

      return {
        total: (typeof total === 'number' ? total : total?.value) ?? hits.length,
        results: hits.map((hit) => hit._source as TextUnitEs),
      };
    }
    //TODO: throw an Error as 404
    else return { total: 0, results: [] };
  }

  public async positions(datasetId: string): Promise<Readable> {
    // /!\ file name defined by python script in admin/core/services/embeddings/reduction.py
    return createReadStream(`${process.env.DATA_FOLDER}/file/${datasetId}/textUnitsPositions.csv`);
  }
}
