import {
  AggregationsValueCountAggregate,
  MsearchResponseItem,
} from '@elastic/elasticsearch/lib/api/types';
import Boom from '@hapi/boom';
import { isNumber } from 'lodash';

import { CollectionEs, TextUnitEs } from '../../types';
import { client } from '../elastic';

export class CollectionsService {
  async get(datasetSlug: string, id: string, from = 0, size = 100) {
    const { responses } = await client.msearch({
      searches: [
        { index: `tut_${datasetSlug}_collection` },
        {
          query: {
            ids: {
              values: [id],
            },
          },
        },
        { index: `tut_${datasetSlug}_textunit` },
        {
          from,
          size,
          query: {
            term: {
              'collection.id': {
                value: id,
              },
            },
          },
          sort: [{ 'document.id': 'asc' }, { indexInDocument: 'asc' }],
          aggs: {
            document: {
              value_count: {
                field: 'document.id',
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

    let nbTextUnit = 0;
    if (unitsResp.hits.total) {
      nbTextUnit = isNumber(unitsResp.hits.total)
        ? unitsResp.hits.total
        : unitsResp.hits.total.value;
    }

    return {
      collection: collectionResp.hits.hits[0]._source as CollectionEs,
      textUnits: {
        values: unitsResp.hits.hits.map((hit) => hit._source as TextUnitEs),
        counts: {
          textunits: nbTextUnit,
          documents: (unitsResp.aggregations?.document as AggregationsValueCountAggregate).value,
        },
      },
    };
  }
}
