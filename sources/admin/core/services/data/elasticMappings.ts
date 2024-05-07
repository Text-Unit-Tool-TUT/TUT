import { IndicesCreateRequest, MappingProperty } from '@elastic/elasticsearch/lib/api/types';
import { mapValues } from 'lodash';

import { ExtraFieldSchema, FieldType, ModelNameType } from '../../types';
import { Postgres } from '../db/Postgres';

const _getEsProperties = (
  extraFields: Record<string, FieldType>,
): Record<string, MappingProperty> => {
  return mapValues(extraFields, (field): MappingProperty => {
    switch (field.type) {
      case 'date':
        return { type: 'date' };
      case 'number':
        return { type: 'float' };
      case 'content':
        return { type: 'text' };
      case 'text':
      default:
        return { type: 'keyword' };
    }
  });
};

export async function getESMappings(
  datasetId: string,
  modelName: ModelNameType,
): Promise<Omit<IndicesCreateRequest, 'index'>> {
  const postgres = Postgres.getInstance();

  const [{ extraFieldsSchema }] = await postgres.sql<
    { extraFieldsSchema: ExtraFieldSchema }[]
  >`SELECT ${postgres.sql('extraFieldsSchema')} from ${postgres.sql('DataSet')} where id=${datasetId} LIMIT 1`;
  console.log(datasetId, JSON.stringify(extraFieldsSchema));
  switch (modelName) {
    case 'TextUnit':
      return {
        mappings: {
          properties: {
            textunit: {
              properties: _getEsProperties(extraFieldsSchema.TextUnit),
            },
            document: {
              properties: _getEsProperties(extraFieldsSchema.Document),
            },
            collection: {
              properties: _getEsProperties(extraFieldsSchema.Collection),
            },
            source: {
              properties: _getEsProperties(extraFieldsSchema.Source),
            },
            parent: {
              properties: _getEsProperties(extraFieldsSchema.TextUnit),
            },
            medias: { properties: _getEsProperties(extraFieldsSchema.Media) },
          },
        },
      };
    default:
      //TODO: extend document model to include collection and medias
      return {
        mappings: {
          properties: {
            [modelName.toLowerCase()]: {
              properties: _getEsProperties(extraFieldsSchema[modelName]),
            },
          },
        },
      };
  }
}
