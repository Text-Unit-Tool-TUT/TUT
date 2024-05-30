import { DataSetEs, DocumentEs, TextUnitEs } from '@tut/admin/core/types';

export interface FullDocument {
  document: DocumentEs;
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
export type Filter = NumberFilter | DateFilter | TextFilter | ContentFilter;

export { DataSetEs, DocumentEs, TextUnitEs };
