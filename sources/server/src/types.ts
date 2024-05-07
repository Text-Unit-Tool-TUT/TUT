export interface Document {
  id: string;
  label: string;
  collection: string;
}

export interface TextUnit {
  id: string;
  label: string;
  content: string;
  vector: number[];
  document: string;
  source: string;
  parent?: string;
  tags?: string[];
}

export interface FullDocument {
  document: Document;
  textUnits: TextUnit[];
}
