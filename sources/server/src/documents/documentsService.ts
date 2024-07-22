import { MsearchResponseItem } from '@elastic/elasticsearch/lib/api/types';
import Boom from '@hapi/boom';

import { client } from '../lib/elastic';
import { DocumentEs, FullDocument, TextUnitEs } from '../types';

export class DocumentsService {
  async get(datasetSlug: string, id: string): Promise<FullDocument> {
    const { responses } = await client.msearch({
      searches: [
        { index: `${datasetSlug}_document` },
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
          // sort: 'indexInDocument',
          query: {
            term: {
              'document.id': {
                value: id,
              },
            },
          },
          from: 0,
          // TODO: should change this value by using the scroll API
          // or something similar
          size: 10000,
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

    return {
      document: docResp.hits.hits[0]._source as DocumentEs,
      textUnits: unitsResp.hits.hits.map((hit) => hit._source as TextUnitEs),
    };
  }
}
