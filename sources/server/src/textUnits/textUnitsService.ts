import { client } from '../lib/elastic';
import { TextUnit } from '../types';

export class TextUnitsService {
  public async search(dataset: string, query: string, from?: number) {
    const {
      hits: { hits, total },
    } = await client.search<TextUnit>({
      index: `${dataset}_textunit`,
      q: query,
      from,
    });

    return {
      total: (typeof total === 'number' ? total : total?.value) ?? hits.length,
      results: hits.map((hit) => hit._source as TextUnit),
    };
  }
}
