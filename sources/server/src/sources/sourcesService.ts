import { MsearchResponseItem } from '@elastic/elasticsearch/lib/api/types';
import Boom from '@hapi/boom';

import { client } from '../lib/elastic';
import { FullSource, SourceEs, TextUnitEs } from '../types';

export class SourcesService {
  async get(datasetSlug: string, id: string): Promise<FullSource> {
    const { responses } = await client.msearch({
      searches: [
        { index: `${datasetSlug}_source` },
        {
          query: {
            ids: {
              values: [id],
            },
          },
        },
        { index: `${datasetSlug}_textunit` },
        {
          size: 1000,
          query: {
            term: {
              'source.id': {
                value: id,
              },
            },
          },
        },
      ],
    });

    const [sourceResp, unitsResp] = responses as [
      MsearchResponseItem<SourceEs>,
      MsearchResponseItem<TextUnitEs>,
    ];

    if ('error' in sourceResp) throw new Error(sourceResp.error.type);
    if ('error' in unitsResp) throw new Error(unitsResp.error.type);
    if (!sourceResp.hits.hits.length)
      throw Boom.notFound(`Source ${id} not found in dataset ${datasetSlug}.`);

    return {
      source: sourceResp.hits.hits[0]._source as SourceEs,
      textUnits: unitsResp.hits.hits.map((hit) => hit._source as TextUnitEs),
    };
  }
}
