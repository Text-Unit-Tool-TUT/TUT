import { MsearchResponseItem } from '@elastic/elasticsearch/lib/api/types';
import Boom from '@hapi/boom';
import { serial as taskInSeries } from '@ouestware/async';
import { isNumber, sortBy } from 'lodash';

import { DocumentEs, FullDocument, TextUnitEs } from '../../types';
import { client } from '../elastic';

export class DocumentsService {
  async get(datasetSlug: string, id: string): Promise<FullDocument> {
    const { responses } = await client.msearch({
      searches: [
        { index: `tut_${datasetSlug}_document` },
        {
          query: {
            ids: {
              values: [id],
            },
          },
        },
        { index: `tut_${datasetSlug}_textunit` },
        {
          query: {
            term: {
              'document.id': {
                value: id,
              },
            },
          },
          from: 0,
          size: 0,
        },
      ],
    });

    const [docResp, unitsResp] = responses as [
      MsearchResponseItem<DocumentEs>,
      MsearchResponseItem<TextUnitEs>,
    ];
    if ('error' in docResp) throw new Error(docResp.error.type);
    if ('error' in unitsResp) throw new Error(unitsResp.error.type);

    if (!docResp.hits.hits.length)
      throw Boom.notFound(`Document ${id} not found in dataset ${datasetSlug}.`);

    // Retrieve all the text unit by batching queries
    let nbTotalTextUnits = 0;
    if (isNumber(unitsResp.hits.total)) nbTotalTextUnits = unitsResp.hits.total;
    else if (unitsResp.hits.total?.relation == 'eq') nbTotalTextUnits = unitsResp.hits.total.value;
    else throw Boom.entityTooLarge();
    const BATCH_SIZE = 100;
    const nbTextUnitBatch = Math.ceil(nbTotalTextUnits / BATCH_SIZE);
    const data = await taskInSeries(
      Array.from(Array(nbTextUnitBatch)).map((_, index) => {
        return async () => {
          const resp = await client.search({
            index: `tut_${datasetSlug}_textunit`,
            query: {
              term: {
                'document.id': {
                  value: id,
                },
              },
            },
            from: index * BATCH_SIZE,
            size: BATCH_SIZE,
          });
          return resp.hits.hits.map((hit) => hit._source as TextUnitEs);
        };
      }),
    );
    return {
      document: docResp.hits.hits[0]._source as DocumentEs,
      textUnits: sortBy(data.flat(), 'indexInDocument'),
    };
  }
}
