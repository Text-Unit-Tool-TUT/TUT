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
  label: string;
  content: string;
  vector: number[];
  document: string;
  source: string;
  parent: string;
  medias: string[];
  tags: string[];
  indexInDocument: number;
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
  collection: WithExtraFields<Collection>;
  source?: WithExtraFields<Source>;
  medias: WithExtraFields<Media>[];
  parent?: WithExtraFields<TextUnit>;
};

export type DocumentEs = Omit<Document, 'collection' | 'medias'> & {
  collection: WithExtraFields<Collection>;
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

// Original Data Mandatory Headers
export const MANDATORY_MODEL_FIELDS: Record<ModelNameType, string[]> = {
  TextUnit: [
    'id',
    'label',
    'content',
    'tags',
    'indexInDocument',
    // those Foreign Key fields will be renamed without the '_id' suffix to meet Keystone schema
    'document_id',
    'source_id',
    'parent_id',
    'media_ids',
  ],
  Document: ['id', 'collection_id', 'label', 'media_ids'],
  Collection: ['id', 'label', 'media_ids'],
  Source: ['id', 'label', 'media_ids'],
  Media: ['id', 'label', 'alt', 'filepath', 'type'],
};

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
