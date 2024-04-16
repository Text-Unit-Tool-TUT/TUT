import { IndicesCreateRequest } from '@elastic/elasticsearch/lib/api/types';

export const indexConfig: Omit<IndicesCreateRequest, 'index'> = {
  settings: {
    analysis: {
      filter: {
        stopwords: {
          type: 'stop',
          stopwords: '_english_',
          ignore_case: true,
        },
        length_min: {
          type: 'length',
          min: 4,
        },
      },
      analyzer: {
        TopAnalyzer: {
          filter: ['stopwords', 'lowercase', 'word_delimiter', 'length_min'],
          type: 'custom',
          tokenizer: 'whitespace',
        },
        SearchAnalyzer: {
          filter: ['stopwords', 'lowercase', 'asciifolding', 'word_delimiter'],
          type: 'custom',
          tokenizer: 'whitespace',
        },
      },
    },
  },
  mappings: {
    properties: {
      id: {
        type: 'keyword',
        store: true,
      },
      label: {
        type: 'keyword',
        store: true,
      },
    },
    dynamic_templates: [
      {
        strings: {
          match_mapping_type: 'string',
          mapping: {
            type: 'text',
            fielddata: true,
            analyzer: 'TopAnalyzer',
            search_analyzer: 'TopAnalyzer',
            fields: {
              raw: {
                type: 'keyword',
              },
            },
          },
        },
      },
    ],
  },
};
