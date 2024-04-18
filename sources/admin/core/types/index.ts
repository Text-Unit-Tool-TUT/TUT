import { ModelNames } from '../datasetModel/specs';

export * from './gql';
export * from './gql/graphql';

export type ExtraFieldSchema = Record<ModelNames, Record<string, FieldType>>;

export interface DataSet {
  id: string;
  name: string;
  slug: string;
  status: 'empty' | 'insert_todo' | 'ready';
  originalData_filename: string;
  originalData_filesize: number;
  extraFieldsSchema: ExtraFieldSchema;
  importLog: ImportReport;
}
export type DataSetInSession = Pick<DataSet, 'id' | 'slug'>;
export interface Collection {
  id: string;
  label: string;
}
export interface Document {
  id: string;
  label: string;
  collection_id: string;
  media_ids: string;
}

export interface TextUnit {
  id: string;
  label: string;
}

export interface Source {
  id: string;
  label: string;
}

export interface Media {
  id: string;
  label: string;
}

export interface ImportReport {
  extraFields: Record<ModelNames, Record<string, FieldType>>;
  headersErrors: ImportErrors[];
  dataErrors?: ImportErrors[];
  dataInserts?: Record<ModelNames, number>;
}

export interface ImportErrors {
  dataFileName: string;
  line?: number;
  model: string;
  fields?: string[];
  message: string;
}

export const EXTRA_FIELD_TYPES = ['text', 'number', 'date'] as const; //TODO: more types
export const EXTRA_FIELD_TYPES_STR = EXTRA_FIELD_TYPES as unknown as string[];
export type ExtraFieldTypes = (typeof EXTRA_FIELD_TYPES)[number];
export interface FieldType {
  type: ExtraFieldTypes;
  multiple?: true;
}

export interface DataSetSpecifications {
  slug: string;
  extraFieldsSchema: Record<ModelNames, Record<string, FieldType>> | null;
}
