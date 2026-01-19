import { values } from 'lodash';

export * from './gql';
export * from './gql/graphql';

export type ExtraFieldSchema = Record<ModelNameType, Record<string, FieldType>>;

export interface DataSet {
  id: string;
  name: string;
  slug: string;
  isPublic: boolean;
  taskReset: string;
  taskCheckFormat: string;
  taskDataImport: string;
  taskEmbeddings: string;
  taskReductionClustering: string;
  taskIndexation: string;
  taskExport: string;
  // eslint-disable-next-line
  taskLogs: Record<string, { type: string; data: any }>;
  originalData_filename: string;
  originalData_filesize: number;
  extraFieldsSchema: ExtraFieldSchema;
  embeddingsModel: string;
  embeddingsUmapNNeighboors: number;
  embeddingsUmapMinDist: number;
  embeddingsUmapMetric: string;
  hdbscanMinClusterSize: number;
  hdbscanMinSamples: number;
  hdbscanClusterSelectionEpsilon: number;
  hdbscanClusterSelectionMethod: string;
  textUnitLabel: string;
  textUnitLabelPlural: string;
  documentLabel: string;
  documentLabelPlural: string;
  sourceLabel: string;
  sourceLabelPlural: string;
  collectionLabel: string;
  collectionLabelPlural: string;
  ragFeature?: boolean;
}

export type DataSetEs = Omit<
  DataSet,
  | 'taskLogs'
  | 'originalData_filename'
  | 'originalData_filesize'
  | 'taskReset'
  | 'taskCheckFormat'
  | 'taskDataImport'
  | 'taskEmbeddings'
  | 'taskReductionClustering'
  | 'taskIndexation'
>;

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
  label?: string;
  content: string;
  vector?: number[];
  document: string;
  source: string;
  parent: string;
  medias: string[];
  tags: string[];
  indexInDocument?: number;
}

export type WithExtraFields<T> = T & Record<Exclude<string, keyof T>, ProcessedDataTypes>;

export interface Source {
  id: string;
  label: string;
}

export interface Media {
  id: string;
  label: string;
  alt?: string;
  filepath: string;
}

export type TextUnitEs = Omit<
  TextUnit,
  'document' | 'collection' | 'source' | 'medias' | 'parent'
> & {
  document: WithExtraFields<Document>;
  collection?: WithExtraFields<Collection>;
  source?: WithExtraFields<Source>;
  medias: WithExtraFields<Media>[];
  parent?: WithExtraFields<TextUnit>;
};

export type DocumentEs = Omit<Document, 'collection' | 'medias'> & {
  collection?: WithExtraFields<Collection>;
  medias: WithExtraFields<Media>[];
};

export type SourceEs = Source & {
  medias: WithExtraFields<Media>[];
};

export type CollectionEs = Collection & {
  medias: WithExtraFields<Media>[];
};

export interface ImportReport {
  extraFields: Record<ModelNameType, Record<string, FieldType>>;
  headersErrors: ImportErrors[];
  dataErrors?: ImportErrors[];
  dataInserts?: Record<ModelNameType, number>;
}

export interface ImportErrors {
  dataFileName: string;
  line?: number;
  model: string;
  fields?: string[];
  message: string;
}

// EXTRA FIELD TYPES
// ~~~~~~~~~~~~~~~~~

export const EXTRA_FIELD_TYPES = [
  'text',
  'integer',
  'float',
  'url',
  'date',
  'datetime',
  'content',
  'json',
] as const; //TODO: more types
export const EXTRA_FIELD_TYPES_STR = EXTRA_FIELD_TYPES as unknown as string[];
export type ExtraFieldTypes = (typeof EXTRA_FIELD_TYPES)[number];
export interface FieldType {
  type: ExtraFieldTypes;
  multiple?: boolean;
}
export type ProcessedDataTypes = string | number | string[] | number[] | null;

export interface DataSetSpecifications {
  slug: string;
  extraFieldsSchema: Record<ModelNameType, Record<string, FieldType>> | null;
}

// order in MODEL_NAMES must follow database insertion strategy: leaf first to respect foreign key constraints
export const MODEL_NAMES = ['Media', 'Collection', 'Source', 'Document', 'TextUnit'] as const;
export const MODEL_NAMES_STR = MODEL_NAMES as unknown as string[];
export type ModelNameType = (typeof MODEL_NAMES)[number]; //TODO: mode models

export type ColumnDef = { dbName: string; exportName: string };
export const TEXTUNIT_FIELD_GENERATED: Array<ColumnDef & { field: FieldType }> = [
  { dbName: 'vector', exportName: 'vector:json', field: { type: 'json' } },
  { dbName: 'embedding', exportName: 'embedding:json', field: { type: 'json' } },
  { dbName: 'cluster', exportName: 'cluster:text', field: { type: 'text' } },
  {
    dbName: 'clusterProbability',
    exportName: 'clusterProbability:float',
    field: { type: 'float' },
  },
];

//
// Types for Dataprep fields
// ~~~~~~~~~~~~~~~~~~~~~~~~
//
interface DataprepFieldTypeGeneric {
  id: string;
  // if defined, then the field is a multi value field
  separator?: string;
  optional?: boolean;
}
interface DataprepFieldString extends DataprepFieldTypeGeneric {
  type: 'text';
}
interface DataprepFieldInteger extends DataprepFieldTypeGeneric {
  type: 'integer';
}
interface DataprepFieldFloat extends DataprepFieldTypeGeneric {
  type: 'float';
}
interface DataprepFieldBoolean extends DataprepFieldTypeGeneric {
  type: 'boolean';
}
interface DataprepFieldDate extends DataprepFieldTypeGeneric {
  type: 'date';
  format: string;
}
interface DataprepFieldDatetime extends DataprepFieldTypeGeneric {
  type: 'datetime';
  format: string;
}
interface DataprepFieldKeywords extends DataprepFieldTypeGeneric {
  type: 'content';
}
interface DataprepFieldUrl extends DataprepFieldTypeGeneric {
  type: 'url';
}

export type DataprepFieldType =
  | DataprepFieldBoolean
  | DataprepFieldString
  | DataprepFieldDate
  | DataprepFieldDatetime
  | DataprepFieldInteger
  | DataprepFieldFloat
  | DataprepFieldKeywords
  | DataprepFieldUrl;

export type Option<T> = { value: T; label: string };
export const FIELD_TYPE_OPTIONS_INDEX: Record<
  DataprepFieldType['type'],
  Option<DataprepFieldType['type']>
> = {
  text: { value: 'text', label: 'Strings' },
  content: { value: 'content', label: 'Text content' },
  url: { value: 'url', label: 'Hypertext links' },
  datetime: { value: 'datetime', label: 'Dates with time' },
  date: { value: 'date', label: 'Dates' },
  float: { value: 'float', label: 'Float numbers' },
  integer: { value: 'integer', label: 'Integers' },
  boolean: { value: 'boolean', label: 'Booleans' },
};

export const FIELD_TYPE_OPTIONS = values(FIELD_TYPE_OPTIONS_INDEX);

export const DEFAULT_FIELD_OPTIONS: Record<DataprepFieldType['type'], DataprepFieldType> = {
  boolean: { id: '', type: 'boolean' },
  text: { id: '', type: 'text' },
  content: { id: '', type: 'content' },
  datetime: { id: '', type: 'date', format: 'dd-MMM-yyyy hh:mm:ss' },
  date: { id: '', type: 'date', format: 'dd-MMM-yyyy' },
  float: { id: '', type: 'float' },
  integer: { id: '', type: 'integer' },
  url: { id: '', type: 'url' },
};

export type ModelTypeDefinition = {
  id: ModelNameType;
  label: string;
  optional: boolean;
  fields: Array<DataprepFieldType>;
  foreignFields?: Array<DataprepFieldType>;
};

export const TUT_MODELS: ModelTypeDefinition[] = [
  {
    id: 'TextUnit',
    label: 'Text Unit',
    optional: false,
    fields: [
      { id: 'id', type: 'text', optional: false },
      { id: 'content', type: 'content', optional: false },
      { id: 'label', type: 'text', optional: true },
      { id: 'indexInDocument', type: 'integer', optional: true },
      { id: 'tags', type: 'text', optional: true, separator: '|' },
    ],
    foreignFields: [
      { id: 'parent_id', type: 'text', optional: true },
      { id: 'document_id', type: 'text', optional: false },
      { id: 'source_id', type: 'text', optional: true },
      { id: 'media_ids', type: 'text', optional: true, separator: '|' },
    ],
  },
  {
    id: 'Document',
    label: 'Document',
    optional: false,
    fields: [
      { id: 'id', type: 'text', optional: false },
      { id: 'label', type: 'text', optional: true },
    ],
    foreignFields: [
      { id: 'collection_id', type: 'text', optional: true },
      { id: 'media_ids', type: 'text', optional: true, separator: '|' },
    ],
  },
  {
    id: 'Collection',
    label: 'Collection',
    optional: true,
    fields: [
      { id: 'id', type: 'text', optional: false },
      { id: 'label', type: 'text', optional: true },
    ],
  },
  {
    id: 'Source',
    label: 'Source',
    optional: true,
    fields: [
      { id: 'id', type: 'text', optional: false },
      { id: 'label', type: 'text', optional: true },
    ],
    foreignFields: [{ id: 'media_ids', type: 'text', optional: true, separator: '|' }],
  },
  {
    id: 'Media',
    label: 'Media',
    optional: true,
    fields: [
      { id: 'id', type: 'text', optional: false },
      { id: 'label', type: 'text', optional: false },
      { id: 'filepath', type: 'text', optional: false },
    ],
  },
];

export type DocumentCsv = Document;
export type CollectionCsv = Collection;
export type SourceCsv = Source;
export type MediaCsv = Media;
export type TextUnitCsv = Omit<TextUnit, 'vector' | 'document' | 'source' | 'parent' | 'medias'> & {
  document_id: string;
  parent_id?: string;
  source_id?: string;
  media_ids?: string[];
};

function getMandatoryFields(modelDef: ModelTypeDefinition): string[] {
  return [
    ...(modelDef.fields.map((f) => f.id) ?? []),
    ...(modelDef.foreignFields?.map((f) => f.id) ?? []),
  ];
}
// Original Data Mandatory Headers
export const MANDATORY_MODEL_FIELDS: Record<ModelNameType, string[]> = {
  TextUnit: getMandatoryFields(TUT_MODELS.find((m) => m.id === 'TextUnit')!),
  Document: getMandatoryFields(TUT_MODELS.find((m) => m.id === 'Document')!),
  Collection: getMandatoryFields(TUT_MODELS.find((m) => m.id === 'Collection')!),
  Source: getMandatoryFields(TUT_MODELS.find((m) => m.id === 'Source')!),
  Media: getMandatoryFields(TUT_MODELS.find((m) => m.id === 'Media')!),
};

export type LlamaTextNode = {
  id: string;
  content: string;
  metadata: unknown;
  vector: number[];
};
