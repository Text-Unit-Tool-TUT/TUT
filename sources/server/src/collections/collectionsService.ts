import { MsearchResponseItem } from '@elastic/elasticsearch/lib/api/types';
import Boom from '@hapi/boom';

import { client } from '../lib/elastic';
import { CollectionEs, FullCollection, TextUnitEs } from '../types';

export class CollectionsService {
  async get(datasetSlug: string, id: string): Promise<FullCollection> {
    const { responses } = await client.msearch({
      searches: [
        { index: `${datasetSlug}_collection` },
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
              'collection.id': {
                value: id,
              },
            },
          },
        },
      ],
    });

    const [collectionResp, unitsResp] = responses as [
      MsearchResponseItem<CollectionEs>,
      MsearchResponseItem<TextUnitEs>,
    ];

    if ('error' in collectionResp) throw new Error(collectionResp.error.type);
    if ('error' in unitsResp) throw new Error(unitsResp.error.type);
    if (!collectionResp.hits.hits.length)
      throw Boom.notFound(`Collection ${id} not found in dataset ${datasetSlug}.`);

    return {
      collection: collectionResp.hits.hits[0]._source as CollectionEs,
      textUnits: unitsResp.hits.hits.map((hit) => hit._source as TextUnitEs),
    };
  }
}
