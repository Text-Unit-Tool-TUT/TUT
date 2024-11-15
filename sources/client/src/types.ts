// Helper types:
import { DatasetContextType } from './core/context';
import type { components } from './generated/openapi';

export type TextUnitPosition = { x: number; y: number; cluster: string };

export type DataLoader<Params, Payload> = (
  ctx: DatasetContextType,
  input: { params: Partial<Params> },
) => Promise<Payload>;

export type TextUnitEs = components['schemas']['TextUnitEs'];
export type DocumentEs = components['schemas']['DocumentEs'];
export type DataSetEs = components['schemas']['DataSetEs'];
export type ExtraFieldType = components['schemas']['ExtraFieldTypes'];

export type NumberFilter = components['schemas']['NumberFilter'];
export type DateFilter = components['schemas']['DateFilter'];
export type TextFilter = components['schemas']['TextFilter'];
export type ContentFilter = components['schemas']['ContentFilter'];
export type BoundingBoxFilter = components['schemas']['BoundingBoxFilter'];
export type Filter = components['schemas']['Filter'];
export type User = components['schemas']['UserData'];
export type FiltersCollections = Record<string, Filter>;
export type FilterState = { query?: string; filters?: FiltersCollections };

export type BadgeType = { label?: string; value: string; className?: string; link?: string };

export type Facet = {
  type: string;
  multiple?: boolean;
  id: string;
  label: string;
};

// The following values are just here to help translate the facet descriptions from DataSetES to the
// actual keys indexed into the TextUnitEs. The typings may look odd, but they are basically here
// just to ensure that if the keys are renamed someday, it breaks:
const MODEL_KEYS: (keyof components['schemas']['ExtraFieldSchema'])[] = [
  'Media',
  'Collection',
  'Source',
  'Document',
];
const DATA_KEYS: (keyof TextUnitEs)[] = ['medias', 'source', 'collection', 'document'];
export const MODEL_TO_DATA_KEYS: Record<string, string> = {
  Media: 'medias',
  Collection: 'collection',
  Source: 'source',
  Document: 'document',
} as Record<(typeof MODEL_KEYS)[number], (typeof DATA_KEYS)[number]>;

export const DATA_TO_MODEL_KEYS: Record<string, string> = {
  medias: 'Media',
  collection: 'Collection',
  source: 'Source',
  document: 'Document',
} as Record<(typeof DATA_KEYS)[number], (typeof MODEL_KEYS)[number]>;
