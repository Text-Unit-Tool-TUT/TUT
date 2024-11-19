import {
  AggregationsValueCountAggregate,
  MsearchResponseItem,
} from '@elastic/elasticsearch/lib/api/types';
import Boom from '@hapi/boom';
import { isNumber } from 'lodash';

import { SourceEs, TextUnitEs } from '../../types';
import { client } from '../elastic';

export class SourcesService {
  async get(datasetSlug: string, id: string, from = 0, size = 100) {
    const { responses } = await client.msearch({
      searches: [
        { index: `tut_${datasetSlug}_source` },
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
              'source.id': {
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

    const [sourceResp, unitsResp] = responses as [
      MsearchResponseItem<SourceEs>,
      MsearchResponseItem<TextUnitEs>,
    ];

    if ('error' in sourceResp) throw new Error(sourceResp.error.type);
    if ('error' in unitsResp) throw new Error(unitsResp.error.type);
    if (!sourceResp.hits.hits.length)
      throw Boom.notFound(`Source ${id} not found in dataset ${datasetSlug}.`);

    let nbTextUnit = 0;
    if (unitsResp.hits.total) {
      nbTextUnit = isNumber(unitsResp.hits.total)
        ? unitsResp.hits.total
        : unitsResp.hits.total.value;
    }

    return {
      source: sourceResp.hits.hits[0]._source as SourceEs,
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
