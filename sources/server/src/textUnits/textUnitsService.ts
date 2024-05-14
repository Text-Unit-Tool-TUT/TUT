import { client } from '../lib/elastic';
import { TextUnit } from '../types';

export class TextUnitsService {
  public async search(dataset: string, query: string, from?: number): Promise<TextUnit[] | null> {
    const {
      hits: { hits },
    } = await client.search<TextUnit>({
      index: `${dataset}_textunit`,
      q: query,
      from,
    });

    return hits.map((hit) => hit._source as TextUnit);
  }
}
