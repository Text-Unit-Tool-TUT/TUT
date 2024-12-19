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

export { DataSetEs, DocumentEs, TextUnitEs, SourceEs, CollectionEs };

export type EsAggreagationItem = { key: string; doc_count: number };
