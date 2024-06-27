import { IndicesCreateRequest, MappingProperty } from '@elastic/elasticsearch/lib/api/types';
import { mapValues } from 'lodash';

import { ExtraFieldSchema, FieldType, ModelNameType } from '../../types';
import { Postgres } from '../db/Postgres';

const _getEsProperties = (
  extraFields: Record<string, FieldType>,
): Record<string, MappingProperty> => {
  return mapValues(extraFields, (field): MappingProperty => {
    switch (field.type) {
      case 'datetime':
      case 'date':
        return { type: 'date' };
      case 'float':
        return { type: 'float' };
      case 'integer':
        return { type: 'integer' };
      case 'content':
        return { type: 'text' };
      case 'text':
      default:
        return { type: 'keyword' };
    }
  });
};

export const datasetESMappings: Omit<IndicesCreateRequest, 'index'> = {
  mappings: {
    properties: {
      extraFieldsSchema: {
        properties: {
          Media: { type: 'object' },
          Source: { type: 'object' },
          Document: { type: 'object' },
          TextUnit: { type: 'object' },
          Collection: { type: 'object' },
        },
      },
    },
  },
};

export async function getModelESMappings(
  datasetId: string,
  modelName: ModelNameType,
): Promise<Omit<IndicesCreateRequest, 'index'>> {
  const postgres = Postgres.getInstance();

  const [{ extraFieldsSchema }] = await postgres.sql<
    { extraFieldsSchema: ExtraFieldSchema | null }[]
  >`SELECT ${postgres.sql('extraFieldsSchema')} from ${postgres.sql('DataSet')} where id=${datasetId} LIMIT 1`;

  switch (modelName) {
    case 'TextUnit':
      return {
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
            content: {
              type: 'text',
              fielddata: true,
              analyzer: 'TopAnalyzer',
              search_analyzer: 'TopAnalyzer',
            },
            indexInDocument: {
              type: 'integer',
            },
            vector: {
              type: 'dense_vector',
              dims: 96,
            },
            cluster: {
              type: 'keyword',
            },
            clusterProbability: {
              type: 'float',
            },
            embedding: { type: 'geo_point' },
            ..._getEsProperties(extraFieldsSchema?.TextUnit || {}),
            document: {
              properties: _getEsProperties(extraFieldsSchema?.Document || {}),
            },
            collection: {
              properties: _getEsProperties(extraFieldsSchema?.Collection || {}),
            },
            source: {
              properties: _getEsProperties(extraFieldsSchema?.Source || {}),
            },
            parent: {
              properties: _getEsProperties(extraFieldsSchema?.TextUnit || {}),
            },
            medias: { properties: _getEsProperties(extraFieldsSchema?.Media || {}) },
          },
        },
      };
    default:
      //TODO: extend document model to include collection and medias
      return {
        mappings: {
          properties: {
            [modelName.toLowerCase()]: {
              properties: _getEsProperties(extraFieldsSchema ? extraFieldsSchema[modelName] : {}),
            },
          },
        },
      };
  }
}
