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

export type NumberFilter = {
  type: 'number';
  min?: number;
  max?: number;
};
export type DateFilter = {
  type: 'date';
  min?: Date;
  max?: Date;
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
