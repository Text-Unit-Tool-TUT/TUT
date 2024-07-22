import { CollectionEs, DataSetEs, DocumentEs, SourceEs, TextUnitEs } from '@tut/admin/core/types';

export interface FullDocument {
  document: DocumentEs;
  textUnits: TextUnitEs[];
}

export interface FullSource {
  source: SourceEs;
  textUnits: TextUnitEs[];
}

export interface FullCollection {
  collection: CollectionEs;
  textUnits: TextUnitEs[];
}

export type NumberFilter = {
  type: 'number';
  min?: number;
  max?: number;
};
export type DateFilter = {
  type: 'date';
  min?: number;
  max?: number;
};
export type TextFilter = {
  type: 'text';
  values: string[];
};
export type ContentFilter = {
  type: 'content';
  query: string;
};
export type BoundingBoxFilter = {
  type: 'boundingBox';
  topLeft: number[];
  bottomRight: number[];
};
export type Filter = NumberFilter | DateFilter | TextFilter | ContentFilter | BoundingBoxFilter;

export { DataSetEs, DocumentEs, TextUnitEs, SourceEs, CollectionEs };

export type EsAggreagationItem = { key: string; doc_count: number };
