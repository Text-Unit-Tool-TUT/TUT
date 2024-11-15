/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: { input: any; output: any; }
  /** The `Upload` scalar type represents a file upload. */
  Upload: { input: any; output: any; }
};

export type AuthenticatedItem = User;

export type BooleanFilter = {
  equals?: InputMaybe<Scalars['Boolean']['input']>;
  not?: InputMaybe<BooleanFilter>;
};

export type Content = {
  __typename?: 'Content';
  about?: Maybe<Content_About_Document>;
  id: Scalars['ID']['output'];
  welcome?: Maybe<Content_Welcome_Document>;
};

export type ContentCreateInput = {
  about?: InputMaybe<Scalars['JSON']['input']>;
  welcome?: InputMaybe<Scalars['JSON']['input']>;
};

export type ContentOrderByInput = {
  id?: InputMaybe<OrderDirection>;
};

export type ContentUpdateArgs = {
  data: ContentUpdateInput;
  where?: ContentWhereUniqueInput;
};

export type ContentUpdateInput = {
  about?: InputMaybe<Scalars['JSON']['input']>;
  welcome?: InputMaybe<Scalars['JSON']['input']>;
};

export type ContentWhereInput = {
  AND?: InputMaybe<Array<ContentWhereInput>>;
  NOT?: InputMaybe<Array<ContentWhereInput>>;
  OR?: InputMaybe<Array<ContentWhereInput>>;
  id?: InputMaybe<IdFilter>;
};

export type ContentWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Content_About_Document = {
  __typename?: 'Content_about_Document';
  document: Scalars['JSON']['output'];
};


export type Content_About_DocumentDocumentArgs = {
  hydrateRelationships?: Scalars['Boolean']['input'];
};

export type Content_Welcome_Document = {
  __typename?: 'Content_welcome_Document';
  document: Scalars['JSON']['output'];
};


export type Content_Welcome_DocumentDocumentArgs = {
  hydrateRelationships?: Scalars['Boolean']['input'];
};

export type CreateInitialUserInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
};

export type DataSet = {
  __typename?: 'DataSet';
  collectionLabel?: Maybe<Scalars['String']['output']>;
  collectionLabelPlural?: Maybe<Scalars['String']['output']>;
  documentLabel?: Maybe<Scalars['String']['output']>;
  documentLabelPlural?: Maybe<Scalars['String']['output']>;
  embeddingsModel?: Maybe<Scalars['String']['output']>;
  embeddingsUmapMetric?: Maybe<Scalars['String']['output']>;
  embeddingsUmapMinDist?: Maybe<Scalars['Float']['output']>;
  embeddingsUmapNNeighboors?: Maybe<Scalars['Int']['output']>;
  extraFieldsSchema?: Maybe<Scalars['JSON']['output']>;
  hdbscanClusterSelectionEpsilon?: Maybe<Scalars['Float']['output']>;
  hdbscanClusterSelectionMethod?: Maybe<Scalars['String']['output']>;
  hdbscanMinClusterSize?: Maybe<Scalars['Int']['output']>;
  hdbscanMinSamples?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  isPublic?: Maybe<Scalars['Boolean']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  originalData?: Maybe<FileFieldOutput>;
  slug?: Maybe<Scalars['String']['output']>;
  sourceLabel?: Maybe<Scalars['String']['output']>;
  sourceLabelPlural?: Maybe<Scalars['String']['output']>;
  taskCheckFormat?: Maybe<Scalars['String']['output']>;
  taskDataImport?: Maybe<Scalars['String']['output']>;
  taskEmbeddings?: Maybe<Scalars['String']['output']>;
  taskExport?: Maybe<Scalars['String']['output']>;
  taskIndexation?: Maybe<Scalars['String']['output']>;
  taskLogs?: Maybe<Scalars['JSON']['output']>;
  taskReductionClustering?: Maybe<Scalars['String']['output']>;
  taskReset?: Maybe<Scalars['String']['output']>;
  textUnitLabel?: Maybe<Scalars['String']['output']>;
  textUnitLabelPlural?: Maybe<Scalars['String']['output']>;
  users?: Maybe<Array<User>>;
  usersCount?: Maybe<Scalars['Int']['output']>;
};


export type DataSetUsersArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  orderBy?: Array<UserOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: UserWhereInput;
};


export type DataSetUsersCountArgs = {
  where?: UserWhereInput;
};

export type DataSetCreateInput = {
  collectionLabel?: InputMaybe<Scalars['String']['input']>;
  collectionLabelPlural?: InputMaybe<Scalars['String']['input']>;
  documentLabel?: InputMaybe<Scalars['String']['input']>;
  documentLabelPlural?: InputMaybe<Scalars['String']['input']>;
  embeddingsModel?: InputMaybe<Scalars['String']['input']>;
  embeddingsUmapMetric?: InputMaybe<Scalars['String']['input']>;
  embeddingsUmapMinDist?: InputMaybe<Scalars['Float']['input']>;
  embeddingsUmapNNeighboors?: InputMaybe<Scalars['Int']['input']>;
  extraFieldsSchema?: InputMaybe<Scalars['JSON']['input']>;
  hdbscanClusterSelectionEpsilon?: InputMaybe<Scalars['Float']['input']>;
  hdbscanClusterSelectionMethod?: InputMaybe<Scalars['String']['input']>;
  hdbscanMinClusterSize?: InputMaybe<Scalars['Int']['input']>;
  hdbscanMinSamples?: InputMaybe<Scalars['Int']['input']>;
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  originalData?: InputMaybe<FileFieldInput>;
  slug?: InputMaybe<Scalars['String']['input']>;
  sourceLabel?: InputMaybe<Scalars['String']['input']>;
  sourceLabelPlural?: InputMaybe<Scalars['String']['input']>;
  taskCheckFormat?: InputMaybe<Scalars['String']['input']>;
  taskDataImport?: InputMaybe<Scalars['String']['input']>;
  taskEmbeddings?: InputMaybe<Scalars['String']['input']>;
  taskExport?: InputMaybe<Scalars['String']['input']>;
  taskIndexation?: InputMaybe<Scalars['String']['input']>;
  taskLogs?: InputMaybe<Scalars['JSON']['input']>;
  taskReductionClustering?: InputMaybe<Scalars['String']['input']>;
  taskReset?: InputMaybe<Scalars['String']['input']>;
  textUnitLabel?: InputMaybe<Scalars['String']['input']>;
  textUnitLabelPlural?: InputMaybe<Scalars['String']['input']>;
  users?: InputMaybe<UserRelateToManyForCreateInput>;
};

export type DataSetManyRelationFilter = {
  every?: InputMaybe<DataSetWhereInput>;
  none?: InputMaybe<DataSetWhereInput>;
  some?: InputMaybe<DataSetWhereInput>;
};

export type DataSetOrderByInput = {
  collectionLabel?: InputMaybe<OrderDirection>;
  collectionLabelPlural?: InputMaybe<OrderDirection>;
  documentLabel?: InputMaybe<OrderDirection>;
  documentLabelPlural?: InputMaybe<OrderDirection>;
  embeddingsModel?: InputMaybe<OrderDirection>;
  embeddingsUmapMetric?: InputMaybe<OrderDirection>;
  embeddingsUmapMinDist?: InputMaybe<OrderDirection>;
  embeddingsUmapNNeighboors?: InputMaybe<OrderDirection>;
  hdbscanClusterSelectionEpsilon?: InputMaybe<OrderDirection>;
  hdbscanClusterSelectionMethod?: InputMaybe<OrderDirection>;
  hdbscanMinClusterSize?: InputMaybe<OrderDirection>;
  hdbscanMinSamples?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  isPublic?: InputMaybe<OrderDirection>;
  name?: InputMaybe<OrderDirection>;
  slug?: InputMaybe<OrderDirection>;
  sourceLabel?: InputMaybe<OrderDirection>;
  sourceLabelPlural?: InputMaybe<OrderDirection>;
  taskCheckFormat?: InputMaybe<OrderDirection>;
  taskDataImport?: InputMaybe<OrderDirection>;
  taskEmbeddings?: InputMaybe<OrderDirection>;
  taskExport?: InputMaybe<OrderDirection>;
  taskIndexation?: InputMaybe<OrderDirection>;
  taskReductionClustering?: InputMaybe<OrderDirection>;
  taskReset?: InputMaybe<OrderDirection>;
  textUnitLabel?: InputMaybe<OrderDirection>;
  textUnitLabelPlural?: InputMaybe<OrderDirection>;
};

export type DataSetRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<DataSetWhereUniqueInput>>;
  create?: InputMaybe<Array<DataSetCreateInput>>;
};

export type DataSetRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<DataSetWhereUniqueInput>>;
  create?: InputMaybe<Array<DataSetCreateInput>>;
  disconnect?: InputMaybe<Array<DataSetWhereUniqueInput>>;
  set?: InputMaybe<Array<DataSetWhereUniqueInput>>;
};

export type DataSetUpdateArgs = {
  data: DataSetUpdateInput;
  where: DataSetWhereUniqueInput;
};

export type DataSetUpdateInput = {
  collectionLabel?: InputMaybe<Scalars['String']['input']>;
  collectionLabelPlural?: InputMaybe<Scalars['String']['input']>;
  documentLabel?: InputMaybe<Scalars['String']['input']>;
  documentLabelPlural?: InputMaybe<Scalars['String']['input']>;
  embeddingsModel?: InputMaybe<Scalars['String']['input']>;
  embeddingsUmapMetric?: InputMaybe<Scalars['String']['input']>;
  embeddingsUmapMinDist?: InputMaybe<Scalars['Float']['input']>;
  embeddingsUmapNNeighboors?: InputMaybe<Scalars['Int']['input']>;
  extraFieldsSchema?: InputMaybe<Scalars['JSON']['input']>;
  hdbscanClusterSelectionEpsilon?: InputMaybe<Scalars['Float']['input']>;
  hdbscanClusterSelectionMethod?: InputMaybe<Scalars['String']['input']>;
  hdbscanMinClusterSize?: InputMaybe<Scalars['Int']['input']>;
  hdbscanMinSamples?: InputMaybe<Scalars['Int']['input']>;
  isPublic?: InputMaybe<Scalars['Boolean']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  originalData?: InputMaybe<FileFieldInput>;
  slug?: InputMaybe<Scalars['String']['input']>;
  sourceLabel?: InputMaybe<Scalars['String']['input']>;
  sourceLabelPlural?: InputMaybe<Scalars['String']['input']>;
  taskCheckFormat?: InputMaybe<Scalars['String']['input']>;
  taskDataImport?: InputMaybe<Scalars['String']['input']>;
  taskEmbeddings?: InputMaybe<Scalars['String']['input']>;
  taskExport?: InputMaybe<Scalars['String']['input']>;
  taskIndexation?: InputMaybe<Scalars['String']['input']>;
  taskLogs?: InputMaybe<Scalars['JSON']['input']>;
  taskReductionClustering?: InputMaybe<Scalars['String']['input']>;
  taskReset?: InputMaybe<Scalars['String']['input']>;
  textUnitLabel?: InputMaybe<Scalars['String']['input']>;
  textUnitLabelPlural?: InputMaybe<Scalars['String']['input']>;
  users?: InputMaybe<UserRelateToManyForUpdateInput>;
};

export type DataSetWhereInput = {
  AND?: InputMaybe<Array<DataSetWhereInput>>;
  NOT?: InputMaybe<Array<DataSetWhereInput>>;
  OR?: InputMaybe<Array<DataSetWhereInput>>;
  collectionLabel?: InputMaybe<StringFilter>;
  collectionLabelPlural?: InputMaybe<StringFilter>;
  documentLabel?: InputMaybe<StringFilter>;
  documentLabelPlural?: InputMaybe<StringFilter>;
  embeddingsModel?: InputMaybe<StringFilter>;
  embeddingsUmapMetric?: InputMaybe<StringFilter>;
  embeddingsUmapMinDist?: InputMaybe<FloatFilter>;
  embeddingsUmapNNeighboors?: InputMaybe<IntFilter>;
  hdbscanClusterSelectionEpsilon?: InputMaybe<FloatFilter>;
  hdbscanClusterSelectionMethod?: InputMaybe<StringFilter>;
  hdbscanMinClusterSize?: InputMaybe<IntFilter>;
  hdbscanMinSamples?: InputMaybe<IntFilter>;
  id?: InputMaybe<IdFilter>;
  isPublic?: InputMaybe<BooleanFilter>;
  name?: InputMaybe<StringFilter>;
  slug?: InputMaybe<StringFilter>;
  sourceLabel?: InputMaybe<StringFilter>;
  sourceLabelPlural?: InputMaybe<StringFilter>;
  taskCheckFormat?: InputMaybe<StringNullableFilter>;
  taskDataImport?: InputMaybe<StringNullableFilter>;
  taskEmbeddings?: InputMaybe<StringNullableFilter>;
  taskExport?: InputMaybe<StringNullableFilter>;
  taskIndexation?: InputMaybe<StringNullableFilter>;
  taskReductionClustering?: InputMaybe<StringNullableFilter>;
  taskReset?: InputMaybe<StringNullableFilter>;
  textUnitLabel?: InputMaybe<StringFilter>;
  textUnitLabelPlural?: InputMaybe<StringFilter>;
  users?: InputMaybe<UserManyRelationFilter>;
};

export type DataSetWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  slug?: InputMaybe<Scalars['String']['input']>;
};

export type DateTimeNullableFilter = {
  equals?: InputMaybe<Scalars['DateTime']['input']>;
  gt?: InputMaybe<Scalars['DateTime']['input']>;
  gte?: InputMaybe<Scalars['DateTime']['input']>;
  in?: InputMaybe<Array<Scalars['DateTime']['input']>>;
  lt?: InputMaybe<Scalars['DateTime']['input']>;
  lte?: InputMaybe<Scalars['DateTime']['input']>;
  not?: InputMaybe<DateTimeNullableFilter>;
  notIn?: InputMaybe<Array<Scalars['DateTime']['input']>>;
};

export type FileFieldInput = {
  upload: Scalars['Upload']['input'];
};

export type FileFieldOutput = {
  __typename?: 'FileFieldOutput';
  filename: Scalars['String']['output'];
  filesize: Scalars['Int']['output'];
  url: Scalars['String']['output'];
};

export type FloatFilter = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  gt?: InputMaybe<Scalars['Float']['input']>;
  gte?: InputMaybe<Scalars['Float']['input']>;
  in?: InputMaybe<Array<Scalars['Float']['input']>>;
  lt?: InputMaybe<Scalars['Float']['input']>;
  lte?: InputMaybe<Scalars['Float']['input']>;
  not?: InputMaybe<FloatFilter>;
  notIn?: InputMaybe<Array<Scalars['Float']['input']>>;
};

export type FloatNullableFilter = {
  equals?: InputMaybe<Scalars['Float']['input']>;
  gt?: InputMaybe<Scalars['Float']['input']>;
  gte?: InputMaybe<Scalars['Float']['input']>;
  in?: InputMaybe<Array<Scalars['Float']['input']>>;
  lt?: InputMaybe<Scalars['Float']['input']>;
  lte?: InputMaybe<Scalars['Float']['input']>;
  not?: InputMaybe<FloatNullableFilter>;
  notIn?: InputMaybe<Array<Scalars['Float']['input']>>;
};

export type IdFilter = {
  equals?: InputMaybe<Scalars['ID']['input']>;
  gt?: InputMaybe<Scalars['ID']['input']>;
  gte?: InputMaybe<Scalars['ID']['input']>;
  in?: InputMaybe<Array<Scalars['ID']['input']>>;
  lt?: InputMaybe<Scalars['ID']['input']>;
  lte?: InputMaybe<Scalars['ID']['input']>;
  not?: InputMaybe<IdFilter>;
  notIn?: InputMaybe<Array<Scalars['ID']['input']>>;
};

export type IntFilter = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<Scalars['Int']['input']>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
  not?: InputMaybe<IntFilter>;
  notIn?: InputMaybe<Array<Scalars['Int']['input']>>;
};

export type KeystoneAdminMeta = {
  __typename?: 'KeystoneAdminMeta';
  list?: Maybe<KeystoneAdminUiListMeta>;
  lists: Array<KeystoneAdminUiListMeta>;
};


export type KeystoneAdminMetaListArgs = {
  key: Scalars['String']['input'];
};

export type KeystoneAdminUiFieldGroupMeta = {
  __typename?: 'KeystoneAdminUIFieldGroupMeta';
  description?: Maybe<Scalars['String']['output']>;
  fields: Array<KeystoneAdminUiFieldMeta>;
  label: Scalars['String']['output'];
};

export type KeystoneAdminUiFieldMeta = {
  __typename?: 'KeystoneAdminUIFieldMeta';
  createView: KeystoneAdminUiFieldMetaCreateView;
  customViewsIndex?: Maybe<Scalars['Int']['output']>;
  description?: Maybe<Scalars['String']['output']>;
  fieldMeta?: Maybe<Scalars['JSON']['output']>;
  isFilterable: Scalars['Boolean']['output'];
  isNonNull?: Maybe<Array<KeystoneAdminUiFieldMetaIsNonNull>>;
  isOrderable: Scalars['Boolean']['output'];
  itemView?: Maybe<KeystoneAdminUiFieldMetaItemView>;
  label: Scalars['String']['output'];
  listView: KeystoneAdminUiFieldMetaListView;
  path: Scalars['String']['output'];
  search?: Maybe<QueryMode>;
  viewsIndex: Scalars['Int']['output'];
};


export type KeystoneAdminUiFieldMetaItemViewArgs = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type KeystoneAdminUiFieldMetaCreateView = {
  __typename?: 'KeystoneAdminUIFieldMetaCreateView';
  fieldMode: KeystoneAdminUiFieldMetaCreateViewFieldMode;
};

export enum KeystoneAdminUiFieldMetaCreateViewFieldMode {
  Edit = 'edit',
  Hidden = 'hidden'
}

export enum KeystoneAdminUiFieldMetaIsNonNull {
  Create = 'create',
  Read = 'read',
  Update = 'update'
}

export type KeystoneAdminUiFieldMetaItemView = {
  __typename?: 'KeystoneAdminUIFieldMetaItemView';
  fieldMode?: Maybe<KeystoneAdminUiFieldMetaItemViewFieldMode>;
  fieldPosition?: Maybe<KeystoneAdminUiFieldMetaItemViewFieldPosition>;
};

export enum KeystoneAdminUiFieldMetaItemViewFieldMode {
  Edit = 'edit',
  Hidden = 'hidden',
  Read = 'read'
}

export enum KeystoneAdminUiFieldMetaItemViewFieldPosition {
  Form = 'form',
  Sidebar = 'sidebar'
}

export type KeystoneAdminUiFieldMetaListView = {
  __typename?: 'KeystoneAdminUIFieldMetaListView';
  fieldMode: KeystoneAdminUiFieldMetaListViewFieldMode;
};

export enum KeystoneAdminUiFieldMetaListViewFieldMode {
  Hidden = 'hidden',
  Read = 'read'
}

export type KeystoneAdminUiListMeta = {
  __typename?: 'KeystoneAdminUIListMeta';
  description?: Maybe<Scalars['String']['output']>;
  fields: Array<KeystoneAdminUiFieldMeta>;
  groups: Array<KeystoneAdminUiFieldGroupMeta>;
  hideCreate: Scalars['Boolean']['output'];
  hideDelete: Scalars['Boolean']['output'];
  initialColumns: Array<Scalars['String']['output']>;
  initialSort?: Maybe<KeystoneAdminUiSort>;
  isHidden: Scalars['Boolean']['output'];
  isSingleton: Scalars['Boolean']['output'];
  itemQueryName: Scalars['String']['output'];
  key: Scalars['String']['output'];
  label: Scalars['String']['output'];
  labelField: Scalars['String']['output'];
  listQueryName: Scalars['String']['output'];
  pageSize: Scalars['Int']['output'];
  path: Scalars['String']['output'];
  plural: Scalars['String']['output'];
  singular: Scalars['String']['output'];
};

export type KeystoneAdminUiSort = {
  __typename?: 'KeystoneAdminUISort';
  direction: KeystoneAdminUiSortDirection;
  field: Scalars['String']['output'];
};

export enum KeystoneAdminUiSortDirection {
  Asc = 'ASC',
  Desc = 'DESC'
}

export type KeystoneMeta = {
  __typename?: 'KeystoneMeta';
  adminMeta: KeystoneAdminMeta;
};

export type Mutation = {
  __typename?: 'Mutation';
  authenticateUserWithPassword?: Maybe<UserAuthenticationWithPasswordResult>;
  createContent?: Maybe<Content>;
  createContents?: Maybe<Array<Maybe<Content>>>;
  createDataSet?: Maybe<DataSet>;
  createDataSets?: Maybe<Array<Maybe<DataSet>>>;
  createDigitazationeverydaylifeCollections?: Maybe<Array<Maybe<Digitazationeverydaylife_Collection>>>;
  createDigitazationeverydaylifeDocuments?: Maybe<Array<Maybe<Digitazationeverydaylife_Document>>>;
  createDigitazationeverydaylifeMedias?: Maybe<Array<Maybe<Digitazationeverydaylife_Media>>>;
  createDigitazationeverydaylifeSources?: Maybe<Array<Maybe<Digitazationeverydaylife_Source>>>;
  createDigitazationeverydaylifeTextUnits?: Maybe<Array<Maybe<Digitazationeverydaylife_TextUnit>>>;
  createInitialUser: UserAuthenticationWithPasswordSuccess;
  createUser?: Maybe<User>;
  createUsers?: Maybe<Array<Maybe<User>>>;
  createdigitazationeverydaylife_Collection?: Maybe<Digitazationeverydaylife_Collection>;
  createdigitazationeverydaylife_Document?: Maybe<Digitazationeverydaylife_Document>;
  createdigitazationeverydaylife_Media?: Maybe<Digitazationeverydaylife_Media>;
  createdigitazationeverydaylife_Source?: Maybe<Digitazationeverydaylife_Source>;
  createdigitazationeverydaylife_TextUnit?: Maybe<Digitazationeverydaylife_TextUnit>;
  deleteContent?: Maybe<Content>;
  deleteContents?: Maybe<Array<Maybe<Content>>>;
  deleteDataSet?: Maybe<DataSet>;
  deleteDataSets?: Maybe<Array<Maybe<DataSet>>>;
  deleteDigitazationeverydaylifeCollections?: Maybe<Array<Maybe<Digitazationeverydaylife_Collection>>>;
  deleteDigitazationeverydaylifeDocuments?: Maybe<Array<Maybe<Digitazationeverydaylife_Document>>>;
  deleteDigitazationeverydaylifeMedias?: Maybe<Array<Maybe<Digitazationeverydaylife_Media>>>;
  deleteDigitazationeverydaylifeSources?: Maybe<Array<Maybe<Digitazationeverydaylife_Source>>>;
  deleteDigitazationeverydaylifeTextUnits?: Maybe<Array<Maybe<Digitazationeverydaylife_TextUnit>>>;
  deleteUser?: Maybe<User>;
  deleteUsers?: Maybe<Array<Maybe<User>>>;
  deletedigitazationeverydaylife_Collection?: Maybe<Digitazationeverydaylife_Collection>;
  deletedigitazationeverydaylife_Document?: Maybe<Digitazationeverydaylife_Document>;
  deletedigitazationeverydaylife_Media?: Maybe<Digitazationeverydaylife_Media>;
  deletedigitazationeverydaylife_Source?: Maybe<Digitazationeverydaylife_Source>;
  deletedigitazationeverydaylife_TextUnit?: Maybe<Digitazationeverydaylife_TextUnit>;
  endSession: Scalars['Boolean']['output'];
  updateContent?: Maybe<Content>;
  updateContents?: Maybe<Array<Maybe<Content>>>;
  updateDataSet?: Maybe<DataSet>;
  updateDataSets?: Maybe<Array<Maybe<DataSet>>>;
  updateDigitazationeverydaylifeCollections?: Maybe<Array<Maybe<Digitazationeverydaylife_Collection>>>;
  updateDigitazationeverydaylifeDocuments?: Maybe<Array<Maybe<Digitazationeverydaylife_Document>>>;
  updateDigitazationeverydaylifeMedias?: Maybe<Array<Maybe<Digitazationeverydaylife_Media>>>;
  updateDigitazationeverydaylifeSources?: Maybe<Array<Maybe<Digitazationeverydaylife_Source>>>;
  updateDigitazationeverydaylifeTextUnits?: Maybe<Array<Maybe<Digitazationeverydaylife_TextUnit>>>;
  updateUser?: Maybe<User>;
  updateUsers?: Maybe<Array<Maybe<User>>>;
  updatedigitazationeverydaylife_Collection?: Maybe<Digitazationeverydaylife_Collection>;
  updatedigitazationeverydaylife_Document?: Maybe<Digitazationeverydaylife_Document>;
  updatedigitazationeverydaylife_Media?: Maybe<Digitazationeverydaylife_Media>;
  updatedigitazationeverydaylife_Source?: Maybe<Digitazationeverydaylife_Source>;
  updatedigitazationeverydaylife_TextUnit?: Maybe<Digitazationeverydaylife_TextUnit>;
};


export type MutationAuthenticateUserWithPasswordArgs = {
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
};


export type MutationCreateContentArgs = {
  data: ContentCreateInput;
};


export type MutationCreateContentsArgs = {
  data: Array<ContentCreateInput>;
};


export type MutationCreateDataSetArgs = {
  data: DataSetCreateInput;
};


export type MutationCreateDataSetsArgs = {
  data: Array<DataSetCreateInput>;
};


export type MutationCreateDigitazationeverydaylifeCollectionsArgs = {
  data: Array<Digitazationeverydaylife_CollectionCreateInput>;
};


export type MutationCreateDigitazationeverydaylifeDocumentsArgs = {
  data: Array<Digitazationeverydaylife_DocumentCreateInput>;
};


export type MutationCreateDigitazationeverydaylifeMediasArgs = {
  data: Array<Digitazationeverydaylife_MediaCreateInput>;
};


export type MutationCreateDigitazationeverydaylifeSourcesArgs = {
  data: Array<Digitazationeverydaylife_SourceCreateInput>;
};


export type MutationCreateDigitazationeverydaylifeTextUnitsArgs = {
  data: Array<Digitazationeverydaylife_TextUnitCreateInput>;
};


export type MutationCreateInitialUserArgs = {
  data: CreateInitialUserInput;
};


export type MutationCreateUserArgs = {
  data: UserCreateInput;
};


export type MutationCreateUsersArgs = {
  data: Array<UserCreateInput>;
};


export type MutationCreatedigitazationeverydaylife_CollectionArgs = {
  data: Digitazationeverydaylife_CollectionCreateInput;
};


export type MutationCreatedigitazationeverydaylife_DocumentArgs = {
  data: Digitazationeverydaylife_DocumentCreateInput;
};


export type MutationCreatedigitazationeverydaylife_MediaArgs = {
  data: Digitazationeverydaylife_MediaCreateInput;
};


export type MutationCreatedigitazationeverydaylife_SourceArgs = {
  data: Digitazationeverydaylife_SourceCreateInput;
};


export type MutationCreatedigitazationeverydaylife_TextUnitArgs = {
  data: Digitazationeverydaylife_TextUnitCreateInput;
};


export type MutationDeleteContentArgs = {
  where?: ContentWhereUniqueInput;
};


export type MutationDeleteContentsArgs = {
  where: Array<ContentWhereUniqueInput>;
};


export type MutationDeleteDataSetArgs = {
  where: DataSetWhereUniqueInput;
};


export type MutationDeleteDataSetsArgs = {
  where: Array<DataSetWhereUniqueInput>;
};


export type MutationDeleteDigitazationeverydaylifeCollectionsArgs = {
  where: Array<Digitazationeverydaylife_CollectionWhereUniqueInput>;
};


export type MutationDeleteDigitazationeverydaylifeDocumentsArgs = {
  where: Array<Digitazationeverydaylife_DocumentWhereUniqueInput>;
};


export type MutationDeleteDigitazationeverydaylifeMediasArgs = {
  where: Array<Digitazationeverydaylife_MediaWhereUniqueInput>;
};


export type MutationDeleteDigitazationeverydaylifeSourcesArgs = {
  where: Array<Digitazationeverydaylife_SourceWhereUniqueInput>;
};


export type MutationDeleteDigitazationeverydaylifeTextUnitsArgs = {
  where: Array<Digitazationeverydaylife_TextUnitWhereUniqueInput>;
};


export type MutationDeleteUserArgs = {
  where: UserWhereUniqueInput;
};


export type MutationDeleteUsersArgs = {
  where: Array<UserWhereUniqueInput>;
};


export type MutationDeletedigitazationeverydaylife_CollectionArgs = {
  where: Digitazationeverydaylife_CollectionWhereUniqueInput;
};


export type MutationDeletedigitazationeverydaylife_DocumentArgs = {
  where: Digitazationeverydaylife_DocumentWhereUniqueInput;
};


export type MutationDeletedigitazationeverydaylife_MediaArgs = {
  where: Digitazationeverydaylife_MediaWhereUniqueInput;
};


export type MutationDeletedigitazationeverydaylife_SourceArgs = {
  where: Digitazationeverydaylife_SourceWhereUniqueInput;
};


export type MutationDeletedigitazationeverydaylife_TextUnitArgs = {
  where: Digitazationeverydaylife_TextUnitWhereUniqueInput;
};


export type MutationUpdateContentArgs = {
  data: ContentUpdateInput;
  where?: ContentWhereUniqueInput;
};


export type MutationUpdateContentsArgs = {
  data: Array<ContentUpdateArgs>;
};


export type MutationUpdateDataSetArgs = {
  data: DataSetUpdateInput;
  where: DataSetWhereUniqueInput;
};


export type MutationUpdateDataSetsArgs = {
  data: Array<DataSetUpdateArgs>;
};


export type MutationUpdateDigitazationeverydaylifeCollectionsArgs = {
  data: Array<Digitazationeverydaylife_CollectionUpdateArgs>;
};


export type MutationUpdateDigitazationeverydaylifeDocumentsArgs = {
  data: Array<Digitazationeverydaylife_DocumentUpdateArgs>;
};


export type MutationUpdateDigitazationeverydaylifeMediasArgs = {
  data: Array<Digitazationeverydaylife_MediaUpdateArgs>;
};


export type MutationUpdateDigitazationeverydaylifeSourcesArgs = {
  data: Array<Digitazationeverydaylife_SourceUpdateArgs>;
};


export type MutationUpdateDigitazationeverydaylifeTextUnitsArgs = {
  data: Array<Digitazationeverydaylife_TextUnitUpdateArgs>;
};


export type MutationUpdateUserArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};


export type MutationUpdateUsersArgs = {
  data: Array<UserUpdateArgs>;
};


export type MutationUpdatedigitazationeverydaylife_CollectionArgs = {
  data: Digitazationeverydaylife_CollectionUpdateInput;
  where: Digitazationeverydaylife_CollectionWhereUniqueInput;
};


export type MutationUpdatedigitazationeverydaylife_DocumentArgs = {
  data: Digitazationeverydaylife_DocumentUpdateInput;
  where: Digitazationeverydaylife_DocumentWhereUniqueInput;
};


export type MutationUpdatedigitazationeverydaylife_MediaArgs = {
  data: Digitazationeverydaylife_MediaUpdateInput;
  where: Digitazationeverydaylife_MediaWhereUniqueInput;
};


export type MutationUpdatedigitazationeverydaylife_SourceArgs = {
  data: Digitazationeverydaylife_SourceUpdateInput;
  where: Digitazationeverydaylife_SourceWhereUniqueInput;
};


export type MutationUpdatedigitazationeverydaylife_TextUnitArgs = {
  data: Digitazationeverydaylife_TextUnitUpdateInput;
  where: Digitazationeverydaylife_TextUnitWhereUniqueInput;
};

export type NestedStringFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gte?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lte?: InputMaybe<Scalars['String']['input']>;
  not?: InputMaybe<NestedStringFilter>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export enum OrderDirection {
  Asc = 'asc',
  Desc = 'desc'
}

export type PasswordState = {
  __typename?: 'PasswordState';
  isSet: Scalars['Boolean']['output'];
};

export type Query = {
  __typename?: 'Query';
  authenticatedItem?: Maybe<AuthenticatedItem>;
  content?: Maybe<Content>;
  contents?: Maybe<Array<Content>>;
  contentsCount?: Maybe<Scalars['Int']['output']>;
  dataSet?: Maybe<DataSet>;
  dataSets?: Maybe<Array<DataSet>>;
  dataSetsCount?: Maybe<Scalars['Int']['output']>;
  digitazationeverydaylifeCollections?: Maybe<Array<Digitazationeverydaylife_Collection>>;
  digitazationeverydaylifeCollectionsCount?: Maybe<Scalars['Int']['output']>;
  digitazationeverydaylifeDocuments?: Maybe<Array<Digitazationeverydaylife_Document>>;
  digitazationeverydaylifeDocumentsCount?: Maybe<Scalars['Int']['output']>;
  digitazationeverydaylifeMedias?: Maybe<Array<Digitazationeverydaylife_Media>>;
  digitazationeverydaylifeMediasCount?: Maybe<Scalars['Int']['output']>;
  digitazationeverydaylifeSources?: Maybe<Array<Digitazationeverydaylife_Source>>;
  digitazationeverydaylifeSourcesCount?: Maybe<Scalars['Int']['output']>;
  digitazationeverydaylifeTextUnits?: Maybe<Array<Digitazationeverydaylife_TextUnit>>;
  digitazationeverydaylifeTextUnitsCount?: Maybe<Scalars['Int']['output']>;
  digitazationeverydaylife_Collection?: Maybe<Digitazationeverydaylife_Collection>;
  digitazationeverydaylife_Document?: Maybe<Digitazationeverydaylife_Document>;
  digitazationeverydaylife_Media?: Maybe<Digitazationeverydaylife_Media>;
  digitazationeverydaylife_Source?: Maybe<Digitazationeverydaylife_Source>;
  digitazationeverydaylife_TextUnit?: Maybe<Digitazationeverydaylife_TextUnit>;
  keystone: KeystoneMeta;
  user?: Maybe<User>;
  users?: Maybe<Array<User>>;
  usersCount?: Maybe<Scalars['Int']['output']>;
};


export type QueryContentArgs = {
  where?: ContentWhereUniqueInput;
};


export type QueryContentsArgs = {
  cursor?: InputMaybe<ContentWhereUniqueInput>;
  orderBy?: Array<ContentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: ContentWhereInput;
};


export type QueryContentsCountArgs = {
  where?: ContentWhereInput;
};


export type QueryDataSetArgs = {
  where: DataSetWhereUniqueInput;
};


export type QueryDataSetsArgs = {
  cursor?: InputMaybe<DataSetWhereUniqueInput>;
  orderBy?: Array<DataSetOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: DataSetWhereInput;
};


export type QueryDataSetsCountArgs = {
  where?: DataSetWhereInput;
};


export type QueryDigitazationeverydaylifeCollectionsArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_CollectionWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_CollectionOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_CollectionWhereInput;
};


export type QueryDigitazationeverydaylifeCollectionsCountArgs = {
  where?: Digitazationeverydaylife_CollectionWhereInput;
};


export type QueryDigitazationeverydaylifeDocumentsArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_DocumentWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_DocumentWhereInput;
};


export type QueryDigitazationeverydaylifeDocumentsCountArgs = {
  where?: Digitazationeverydaylife_DocumentWhereInput;
};


export type QueryDigitazationeverydaylifeMediasArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_MediaWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_MediaWhereInput;
};


export type QueryDigitazationeverydaylifeMediasCountArgs = {
  where?: Digitazationeverydaylife_MediaWhereInput;
};


export type QueryDigitazationeverydaylifeSourcesArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_SourceWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_SourceOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_SourceWhereInput;
};


export type QueryDigitazationeverydaylifeSourcesCountArgs = {
  where?: Digitazationeverydaylife_SourceWhereInput;
};


export type QueryDigitazationeverydaylifeTextUnitsArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_TextUnitWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_TextUnitWhereInput;
};


export type QueryDigitazationeverydaylifeTextUnitsCountArgs = {
  where?: Digitazationeverydaylife_TextUnitWhereInput;
};


export type QueryDigitazationeverydaylife_CollectionArgs = {
  where: Digitazationeverydaylife_CollectionWhereUniqueInput;
};


export type QueryDigitazationeverydaylife_DocumentArgs = {
  where: Digitazationeverydaylife_DocumentWhereUniqueInput;
};


export type QueryDigitazationeverydaylife_MediaArgs = {
  where: Digitazationeverydaylife_MediaWhereUniqueInput;
};


export type QueryDigitazationeverydaylife_SourceArgs = {
  where: Digitazationeverydaylife_SourceWhereUniqueInput;
};


export type QueryDigitazationeverydaylife_TextUnitArgs = {
  where: Digitazationeverydaylife_TextUnitWhereUniqueInput;
};


export type QueryUserArgs = {
  where: UserWhereUniqueInput;
};


export type QueryUsersArgs = {
  cursor?: InputMaybe<UserWhereUniqueInput>;
  orderBy?: Array<UserOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: UserWhereInput;
};


export type QueryUsersCountArgs = {
  where?: UserWhereInput;
};

export enum QueryMode {
  Default = 'default',
  Insensitive = 'insensitive'
}

export type StringFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gte?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lte?: InputMaybe<Scalars['String']['input']>;
  mode?: InputMaybe<QueryMode>;
  not?: InputMaybe<NestedStringFilter>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type StringNullableFilter = {
  contains?: InputMaybe<Scalars['String']['input']>;
  endsWith?: InputMaybe<Scalars['String']['input']>;
  equals?: InputMaybe<Scalars['String']['input']>;
  gt?: InputMaybe<Scalars['String']['input']>;
  gte?: InputMaybe<Scalars['String']['input']>;
  in?: InputMaybe<Array<Scalars['String']['input']>>;
  lt?: InputMaybe<Scalars['String']['input']>;
  lte?: InputMaybe<Scalars['String']['input']>;
  mode?: InputMaybe<QueryMode>;
  not?: InputMaybe<StringNullableFilter>;
  notIn?: InputMaybe<Array<Scalars['String']['input']>>;
  startsWith?: InputMaybe<Scalars['String']['input']>;
};

export type User = {
  __typename?: 'User';
  createdAt?: Maybe<Scalars['DateTime']['output']>;
  datasets?: Maybe<Array<DataSet>>;
  datasetsCount?: Maybe<Scalars['Int']['output']>;
  email?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  password?: Maybe<PasswordState>;
  role?: Maybe<Scalars['String']['output']>;
};


export type UserDatasetsArgs = {
  cursor?: InputMaybe<DataSetWhereUniqueInput>;
  orderBy?: Array<DataSetOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: DataSetWhereInput;
};


export type UserDatasetsCountArgs = {
  where?: DataSetWhereInput;
};

export type UserAuthenticationWithPasswordFailure = {
  __typename?: 'UserAuthenticationWithPasswordFailure';
  message: Scalars['String']['output'];
};

export type UserAuthenticationWithPasswordResult = UserAuthenticationWithPasswordFailure | UserAuthenticationWithPasswordSuccess;

export type UserAuthenticationWithPasswordSuccess = {
  __typename?: 'UserAuthenticationWithPasswordSuccess';
  item: User;
  sessionToken: Scalars['String']['output'];
};

export type UserCreateInput = {
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  datasets?: InputMaybe<DataSetRelateToManyForCreateInput>;
  email?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
};

export type UserManyRelationFilter = {
  every?: InputMaybe<UserWhereInput>;
  none?: InputMaybe<UserWhereInput>;
  some?: InputMaybe<UserWhereInput>;
};

export type UserOrderByInput = {
  createdAt?: InputMaybe<OrderDirection>;
  email?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  name?: InputMaybe<OrderDirection>;
  role?: InputMaybe<OrderDirection>;
};

export type UserRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  create?: InputMaybe<Array<UserCreateInput>>;
};

export type UserRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<UserWhereUniqueInput>>;
  create?: InputMaybe<Array<UserCreateInput>>;
  disconnect?: InputMaybe<Array<UserWhereUniqueInput>>;
  set?: InputMaybe<Array<UserWhereUniqueInput>>;
};

export type UserUpdateArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};

export type UserUpdateInput = {
  createdAt?: InputMaybe<Scalars['DateTime']['input']>;
  datasets?: InputMaybe<DataSetRelateToManyForUpdateInput>;
  email?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
};

export type UserWhereInput = {
  AND?: InputMaybe<Array<UserWhereInput>>;
  NOT?: InputMaybe<Array<UserWhereInput>>;
  OR?: InputMaybe<Array<UserWhereInput>>;
  createdAt?: InputMaybe<DateTimeNullableFilter>;
  datasets?: InputMaybe<DataSetManyRelationFilter>;
  email?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  name?: InputMaybe<StringFilter>;
  role?: InputMaybe<StringFilter>;
};

export type UserWhereUniqueInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  id?: InputMaybe<Scalars['ID']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
};

export type Digitazationeverydaylife_Collection = {
  __typename?: 'digitazationeverydaylife_Collection';
  documents?: Maybe<Array<Digitazationeverydaylife_Document>>;
  documentsCount?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Digitazationeverydaylife_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
};


export type Digitazationeverydaylife_CollectionDocumentsArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_DocumentWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_DocumentWhereInput;
};


export type Digitazationeverydaylife_CollectionDocumentsCountArgs = {
  where?: Digitazationeverydaylife_DocumentWhereInput;
};


export type Digitazationeverydaylife_CollectionMediasArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_MediaWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_MediaWhereInput;
};


export type Digitazationeverydaylife_CollectionMediasCountArgs = {
  where?: Digitazationeverydaylife_MediaWhereInput;
};

export type Digitazationeverydaylife_CollectionCreateInput = {
  documents?: InputMaybe<Digitazationeverydaylife_DocumentRelateToManyForCreateInput>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaRelateToManyForCreateInput>;
};

export type Digitazationeverydaylife_CollectionManyRelationFilter = {
  every?: InputMaybe<Digitazationeverydaylife_CollectionWhereInput>;
  none?: InputMaybe<Digitazationeverydaylife_CollectionWhereInput>;
  some?: InputMaybe<Digitazationeverydaylife_CollectionWhereInput>;
};

export type Digitazationeverydaylife_CollectionOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
};

export type Digitazationeverydaylife_CollectionRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Digitazationeverydaylife_CollectionWhereUniqueInput>>;
  create?: InputMaybe<Array<Digitazationeverydaylife_CollectionCreateInput>>;
};

export type Digitazationeverydaylife_CollectionRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Digitazationeverydaylife_CollectionWhereUniqueInput>>;
  create?: InputMaybe<Array<Digitazationeverydaylife_CollectionCreateInput>>;
  disconnect?: InputMaybe<Array<Digitazationeverydaylife_CollectionWhereUniqueInput>>;
  set?: InputMaybe<Array<Digitazationeverydaylife_CollectionWhereUniqueInput>>;
};

export type Digitazationeverydaylife_CollectionRelateToOneForCreateInput = {
  connect?: InputMaybe<Digitazationeverydaylife_CollectionWhereUniqueInput>;
  create?: InputMaybe<Digitazationeverydaylife_CollectionCreateInput>;
};

export type Digitazationeverydaylife_CollectionRelateToOneForUpdateInput = {
  connect?: InputMaybe<Digitazationeverydaylife_CollectionWhereUniqueInput>;
  create?: InputMaybe<Digitazationeverydaylife_CollectionCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Digitazationeverydaylife_CollectionUpdateArgs = {
  data: Digitazationeverydaylife_CollectionUpdateInput;
  where: Digitazationeverydaylife_CollectionWhereUniqueInput;
};

export type Digitazationeverydaylife_CollectionUpdateInput = {
  documents?: InputMaybe<Digitazationeverydaylife_DocumentRelateToManyForUpdateInput>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaRelateToManyForUpdateInput>;
};

export type Digitazationeverydaylife_CollectionWhereInput = {
  AND?: InputMaybe<Array<Digitazationeverydaylife_CollectionWhereInput>>;
  NOT?: InputMaybe<Array<Digitazationeverydaylife_CollectionWhereInput>>;
  OR?: InputMaybe<Array<Digitazationeverydaylife_CollectionWhereInput>>;
  documents?: InputMaybe<Digitazationeverydaylife_DocumentManyRelationFilter>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringNullableFilter>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaManyRelationFilter>;
};

export type Digitazationeverydaylife_CollectionWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Digitazationeverydaylife_Document = {
  __typename?: 'digitazationeverydaylife_Document';
  age_i_me?: Maybe<Scalars['String']['output']>;
  analytic_note_i_o?: Maybe<Scalars['String']['output']>;
  collection?: Maybe<Digitazationeverydaylife_Collection>;
  duration_observed_o?: Maybe<Scalars['String']['output']>;
  extra_o?: Maybe<Scalars['String']['output']>;
  housemates_i_me?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  job_category_i_me?: Maybe<Scalars['String']['output']>;
  job_i_me?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  media_o?: Maybe<Scalars['JSON']['output']>;
  medias?: Maybe<Array<Digitazationeverydaylife_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  notes_o?: Maybe<Scalars['String']['output']>;
  participant_i_o_me?: Maybe<Scalars['String']['output']>;
  people_o?: Maybe<Scalars['String']['output']>;
  platforms?: Maybe<Scalars['JSON']['output']>;
  quotations_o?: Maybe<Scalars['String']['output']>;
  researcher_i_o?: Maybe<Scalars['String']['output']>;
  residence_i_me?: Maybe<Scalars['String']['output']>;
  residence_region_i_me?: Maybe<Scalars['String']['output']>;
  tags?: Maybe<Scalars['JSON']['output']>;
  textUnits?: Maybe<Array<Digitazationeverydaylife_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
};


export type Digitazationeverydaylife_DocumentMediasArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_MediaWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_MediaWhereInput;
};


export type Digitazationeverydaylife_DocumentMediasCountArgs = {
  where?: Digitazationeverydaylife_MediaWhereInput;
};


export type Digitazationeverydaylife_DocumentTextUnitsArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_TextUnitWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_TextUnitWhereInput;
};


export type Digitazationeverydaylife_DocumentTextUnitsCountArgs = {
  where?: Digitazationeverydaylife_TextUnitWhereInput;
};

export type Digitazationeverydaylife_DocumentCreateInput = {
  age_i_me?: InputMaybe<Scalars['String']['input']>;
  analytic_note_i_o?: InputMaybe<Scalars['String']['input']>;
  collection?: InputMaybe<Digitazationeverydaylife_CollectionRelateToOneForCreateInput>;
  duration_observed_o?: InputMaybe<Scalars['String']['input']>;
  extra_o?: InputMaybe<Scalars['String']['input']>;
  housemates_i_me?: InputMaybe<Scalars['String']['input']>;
  job_category_i_me?: InputMaybe<Scalars['String']['input']>;
  job_i_me?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  media_o?: InputMaybe<Scalars['JSON']['input']>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaRelateToManyForCreateInput>;
  notes_o?: InputMaybe<Scalars['String']['input']>;
  participant_i_o_me?: InputMaybe<Scalars['String']['input']>;
  people_o?: InputMaybe<Scalars['String']['input']>;
  platforms?: InputMaybe<Scalars['JSON']['input']>;
  quotations_o?: InputMaybe<Scalars['String']['input']>;
  researcher_i_o?: InputMaybe<Scalars['String']['input']>;
  residence_i_me?: InputMaybe<Scalars['String']['input']>;
  residence_region_i_me?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Scalars['JSON']['input']>;
  textUnits?: InputMaybe<Digitazationeverydaylife_TextUnitRelateToManyForCreateInput>;
};

export type Digitazationeverydaylife_DocumentManyRelationFilter = {
  every?: InputMaybe<Digitazationeverydaylife_DocumentWhereInput>;
  none?: InputMaybe<Digitazationeverydaylife_DocumentWhereInput>;
  some?: InputMaybe<Digitazationeverydaylife_DocumentWhereInput>;
};

export type Digitazationeverydaylife_DocumentOrderByInput = {
  age_i_me?: InputMaybe<OrderDirection>;
  analytic_note_i_o?: InputMaybe<OrderDirection>;
  duration_observed_o?: InputMaybe<OrderDirection>;
  extra_o?: InputMaybe<OrderDirection>;
  housemates_i_me?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  job_category_i_me?: InputMaybe<OrderDirection>;
  job_i_me?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  notes_o?: InputMaybe<OrderDirection>;
  participant_i_o_me?: InputMaybe<OrderDirection>;
  people_o?: InputMaybe<OrderDirection>;
  quotations_o?: InputMaybe<OrderDirection>;
  researcher_i_o?: InputMaybe<OrderDirection>;
  residence_i_me?: InputMaybe<OrderDirection>;
  residence_region_i_me?: InputMaybe<OrderDirection>;
};

export type Digitazationeverydaylife_DocumentRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Digitazationeverydaylife_DocumentWhereUniqueInput>>;
  create?: InputMaybe<Array<Digitazationeverydaylife_DocumentCreateInput>>;
};

export type Digitazationeverydaylife_DocumentRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Digitazationeverydaylife_DocumentWhereUniqueInput>>;
  create?: InputMaybe<Array<Digitazationeverydaylife_DocumentCreateInput>>;
  disconnect?: InputMaybe<Array<Digitazationeverydaylife_DocumentWhereUniqueInput>>;
  set?: InputMaybe<Array<Digitazationeverydaylife_DocumentWhereUniqueInput>>;
};

export type Digitazationeverydaylife_DocumentRelateToOneForCreateInput = {
  connect?: InputMaybe<Digitazationeverydaylife_DocumentWhereUniqueInput>;
  create?: InputMaybe<Digitazationeverydaylife_DocumentCreateInput>;
};

export type Digitazationeverydaylife_DocumentRelateToOneForUpdateInput = {
  connect?: InputMaybe<Digitazationeverydaylife_DocumentWhereUniqueInput>;
  create?: InputMaybe<Digitazationeverydaylife_DocumentCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Digitazationeverydaylife_DocumentUpdateArgs = {
  data: Digitazationeverydaylife_DocumentUpdateInput;
  where: Digitazationeverydaylife_DocumentWhereUniqueInput;
};

export type Digitazationeverydaylife_DocumentUpdateInput = {
  age_i_me?: InputMaybe<Scalars['String']['input']>;
  analytic_note_i_o?: InputMaybe<Scalars['String']['input']>;
  collection?: InputMaybe<Digitazationeverydaylife_CollectionRelateToOneForUpdateInput>;
  duration_observed_o?: InputMaybe<Scalars['String']['input']>;
  extra_o?: InputMaybe<Scalars['String']['input']>;
  housemates_i_me?: InputMaybe<Scalars['String']['input']>;
  job_category_i_me?: InputMaybe<Scalars['String']['input']>;
  job_i_me?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  media_o?: InputMaybe<Scalars['JSON']['input']>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaRelateToManyForUpdateInput>;
  notes_o?: InputMaybe<Scalars['String']['input']>;
  participant_i_o_me?: InputMaybe<Scalars['String']['input']>;
  people_o?: InputMaybe<Scalars['String']['input']>;
  platforms?: InputMaybe<Scalars['JSON']['input']>;
  quotations_o?: InputMaybe<Scalars['String']['input']>;
  researcher_i_o?: InputMaybe<Scalars['String']['input']>;
  residence_i_me?: InputMaybe<Scalars['String']['input']>;
  residence_region_i_me?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Scalars['JSON']['input']>;
  textUnits?: InputMaybe<Digitazationeverydaylife_TextUnitRelateToManyForUpdateInput>;
};

export type Digitazationeverydaylife_DocumentWhereInput = {
  AND?: InputMaybe<Array<Digitazationeverydaylife_DocumentWhereInput>>;
  NOT?: InputMaybe<Array<Digitazationeverydaylife_DocumentWhereInput>>;
  OR?: InputMaybe<Array<Digitazationeverydaylife_DocumentWhereInput>>;
  age_i_me?: InputMaybe<StringNullableFilter>;
  analytic_note_i_o?: InputMaybe<StringNullableFilter>;
  collection?: InputMaybe<Digitazationeverydaylife_CollectionWhereInput>;
  duration_observed_o?: InputMaybe<StringNullableFilter>;
  extra_o?: InputMaybe<StringNullableFilter>;
  housemates_i_me?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<IdFilter>;
  job_category_i_me?: InputMaybe<StringNullableFilter>;
  job_i_me?: InputMaybe<StringNullableFilter>;
  label?: InputMaybe<StringNullableFilter>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaManyRelationFilter>;
  notes_o?: InputMaybe<StringNullableFilter>;
  participant_i_o_me?: InputMaybe<StringNullableFilter>;
  people_o?: InputMaybe<StringNullableFilter>;
  quotations_o?: InputMaybe<StringNullableFilter>;
  researcher_i_o?: InputMaybe<StringNullableFilter>;
  residence_i_me?: InputMaybe<StringNullableFilter>;
  residence_region_i_me?: InputMaybe<StringNullableFilter>;
  textUnits?: InputMaybe<Digitazationeverydaylife_TextUnitManyRelationFilter>;
};

export type Digitazationeverydaylife_DocumentWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Digitazationeverydaylife_Media = {
  __typename?: 'digitazationeverydaylife_Media';
  alt?: Maybe<Scalars['String']['output']>;
  collections?: Maybe<Array<Digitazationeverydaylife_Collection>>;
  collectionsCount?: Maybe<Scalars['Int']['output']>;
  documents?: Maybe<Array<Digitazationeverydaylife_Document>>;
  documentsCount?: Maybe<Scalars['Int']['output']>;
  filepath?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  sources?: Maybe<Array<Digitazationeverydaylife_Source>>;
  sourcesCount?: Maybe<Scalars['Int']['output']>;
  textUnits?: Maybe<Array<Digitazationeverydaylife_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};


export type Digitazationeverydaylife_MediaCollectionsArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_CollectionWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_CollectionOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_CollectionWhereInput;
};


export type Digitazationeverydaylife_MediaCollectionsCountArgs = {
  where?: Digitazationeverydaylife_CollectionWhereInput;
};


export type Digitazationeverydaylife_MediaDocumentsArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_DocumentWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_DocumentWhereInput;
};


export type Digitazationeverydaylife_MediaDocumentsCountArgs = {
  where?: Digitazationeverydaylife_DocumentWhereInput;
};


export type Digitazationeverydaylife_MediaSourcesArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_SourceWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_SourceOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_SourceWhereInput;
};


export type Digitazationeverydaylife_MediaSourcesCountArgs = {
  where?: Digitazationeverydaylife_SourceWhereInput;
};


export type Digitazationeverydaylife_MediaTextUnitsArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_TextUnitWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_TextUnitWhereInput;
};


export type Digitazationeverydaylife_MediaTextUnitsCountArgs = {
  where?: Digitazationeverydaylife_TextUnitWhereInput;
};

export type Digitazationeverydaylife_MediaCreateInput = {
  alt?: InputMaybe<Scalars['String']['input']>;
  collections?: InputMaybe<Digitazationeverydaylife_CollectionRelateToManyForCreateInput>;
  documents?: InputMaybe<Digitazationeverydaylife_DocumentRelateToManyForCreateInput>;
  filepath?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  sources?: InputMaybe<Digitazationeverydaylife_SourceRelateToManyForCreateInput>;
  textUnits?: InputMaybe<Digitazationeverydaylife_TextUnitRelateToManyForCreateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Digitazationeverydaylife_MediaManyRelationFilter = {
  every?: InputMaybe<Digitazationeverydaylife_MediaWhereInput>;
  none?: InputMaybe<Digitazationeverydaylife_MediaWhereInput>;
  some?: InputMaybe<Digitazationeverydaylife_MediaWhereInput>;
};

export type Digitazationeverydaylife_MediaOrderByInput = {
  alt?: InputMaybe<OrderDirection>;
  filepath?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  type?: InputMaybe<OrderDirection>;
};

export type Digitazationeverydaylife_MediaRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Digitazationeverydaylife_MediaWhereUniqueInput>>;
  create?: InputMaybe<Array<Digitazationeverydaylife_MediaCreateInput>>;
};

export type Digitazationeverydaylife_MediaRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Digitazationeverydaylife_MediaWhereUniqueInput>>;
  create?: InputMaybe<Array<Digitazationeverydaylife_MediaCreateInput>>;
  disconnect?: InputMaybe<Array<Digitazationeverydaylife_MediaWhereUniqueInput>>;
  set?: InputMaybe<Array<Digitazationeverydaylife_MediaWhereUniqueInput>>;
};

export type Digitazationeverydaylife_MediaUpdateArgs = {
  data: Digitazationeverydaylife_MediaUpdateInput;
  where: Digitazationeverydaylife_MediaWhereUniqueInput;
};

export type Digitazationeverydaylife_MediaUpdateInput = {
  alt?: InputMaybe<Scalars['String']['input']>;
  collections?: InputMaybe<Digitazationeverydaylife_CollectionRelateToManyForUpdateInput>;
  documents?: InputMaybe<Digitazationeverydaylife_DocumentRelateToManyForUpdateInput>;
  filepath?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  sources?: InputMaybe<Digitazationeverydaylife_SourceRelateToManyForUpdateInput>;
  textUnits?: InputMaybe<Digitazationeverydaylife_TextUnitRelateToManyForUpdateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Digitazationeverydaylife_MediaWhereInput = {
  AND?: InputMaybe<Array<Digitazationeverydaylife_MediaWhereInput>>;
  NOT?: InputMaybe<Array<Digitazationeverydaylife_MediaWhereInput>>;
  OR?: InputMaybe<Array<Digitazationeverydaylife_MediaWhereInput>>;
  alt?: InputMaybe<StringNullableFilter>;
  collections?: InputMaybe<Digitazationeverydaylife_CollectionManyRelationFilter>;
  documents?: InputMaybe<Digitazationeverydaylife_DocumentManyRelationFilter>;
  filepath?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringNullableFilter>;
  sources?: InputMaybe<Digitazationeverydaylife_SourceManyRelationFilter>;
  textUnits?: InputMaybe<Digitazationeverydaylife_TextUnitManyRelationFilter>;
  type?: InputMaybe<StringNullableFilter>;
};

export type Digitazationeverydaylife_MediaWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Digitazationeverydaylife_Source = {
  __typename?: 'digitazationeverydaylife_Source';
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Digitazationeverydaylife_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  textUnits?: Maybe<Array<Digitazationeverydaylife_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
};


export type Digitazationeverydaylife_SourceMediasArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_MediaWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_MediaWhereInput;
};


export type Digitazationeverydaylife_SourceMediasCountArgs = {
  where?: Digitazationeverydaylife_MediaWhereInput;
};


export type Digitazationeverydaylife_SourceTextUnitsArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_TextUnitWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_TextUnitWhereInput;
};


export type Digitazationeverydaylife_SourceTextUnitsCountArgs = {
  where?: Digitazationeverydaylife_TextUnitWhereInput;
};

export type Digitazationeverydaylife_SourceCreateInput = {
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaRelateToManyForCreateInput>;
  textUnits?: InputMaybe<Digitazationeverydaylife_TextUnitRelateToManyForCreateInput>;
};

export type Digitazationeverydaylife_SourceManyRelationFilter = {
  every?: InputMaybe<Digitazationeverydaylife_SourceWhereInput>;
  none?: InputMaybe<Digitazationeverydaylife_SourceWhereInput>;
  some?: InputMaybe<Digitazationeverydaylife_SourceWhereInput>;
};

export type Digitazationeverydaylife_SourceOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
};

export type Digitazationeverydaylife_SourceRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Digitazationeverydaylife_SourceWhereUniqueInput>>;
  create?: InputMaybe<Array<Digitazationeverydaylife_SourceCreateInput>>;
};

export type Digitazationeverydaylife_SourceRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Digitazationeverydaylife_SourceWhereUniqueInput>>;
  create?: InputMaybe<Array<Digitazationeverydaylife_SourceCreateInput>>;
  disconnect?: InputMaybe<Array<Digitazationeverydaylife_SourceWhereUniqueInput>>;
  set?: InputMaybe<Array<Digitazationeverydaylife_SourceWhereUniqueInput>>;
};

export type Digitazationeverydaylife_SourceRelateToOneForCreateInput = {
  connect?: InputMaybe<Digitazationeverydaylife_SourceWhereUniqueInput>;
  create?: InputMaybe<Digitazationeverydaylife_SourceCreateInput>;
};

export type Digitazationeverydaylife_SourceRelateToOneForUpdateInput = {
  connect?: InputMaybe<Digitazationeverydaylife_SourceWhereUniqueInput>;
  create?: InputMaybe<Digitazationeverydaylife_SourceCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Digitazationeverydaylife_SourceUpdateArgs = {
  data: Digitazationeverydaylife_SourceUpdateInput;
  where: Digitazationeverydaylife_SourceWhereUniqueInput;
};

export type Digitazationeverydaylife_SourceUpdateInput = {
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaRelateToManyForUpdateInput>;
  textUnits?: InputMaybe<Digitazationeverydaylife_TextUnitRelateToManyForUpdateInput>;
};

export type Digitazationeverydaylife_SourceWhereInput = {
  AND?: InputMaybe<Array<Digitazationeverydaylife_SourceWhereInput>>;
  NOT?: InputMaybe<Array<Digitazationeverydaylife_SourceWhereInput>>;
  OR?: InputMaybe<Array<Digitazationeverydaylife_SourceWhereInput>>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringNullableFilter>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaManyRelationFilter>;
  textUnits?: InputMaybe<Digitazationeverydaylife_TextUnitManyRelationFilter>;
};

export type Digitazationeverydaylife_SourceWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Digitazationeverydaylife_TextUnit = {
  __typename?: 'digitazationeverydaylife_TextUnit';
  cluster?: Maybe<Scalars['String']['output']>;
  clusterProbability?: Maybe<Scalars['Float']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  date_i_o_me?: Maybe<Scalars['String']['output']>;
  document?: Maybe<Digitazationeverydaylife_Document>;
  embedding?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  indexInDocument?: Maybe<Scalars['Int']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  machine_tags?: Maybe<Scalars['JSON']['output']>;
  medias?: Maybe<Array<Digitazationeverydaylife_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  parent?: Maybe<Digitazationeverydaylife_TextUnit>;
  source?: Maybe<Digitazationeverydaylife_Source>;
  tags?: Maybe<Scalars['JSON']['output']>;
  text_segment_similarity_id?: Maybe<Scalars['JSON']['output']>;
  vector?: Maybe<Scalars['JSON']['output']>;
};


export type Digitazationeverydaylife_TextUnitMediasArgs = {
  cursor?: InputMaybe<Digitazationeverydaylife_MediaWhereUniqueInput>;
  orderBy?: Array<Digitazationeverydaylife_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Digitazationeverydaylife_MediaWhereInput;
};


export type Digitazationeverydaylife_TextUnitMediasCountArgs = {
  where?: Digitazationeverydaylife_MediaWhereInput;
};

export type Digitazationeverydaylife_TextUnitCreateInput = {
  cluster?: InputMaybe<Scalars['String']['input']>;
  clusterProbability?: InputMaybe<Scalars['Float']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  date_i_o_me?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Digitazationeverydaylife_DocumentRelateToOneForCreateInput>;
  embedding?: InputMaybe<Scalars['JSON']['input']>;
  indexInDocument?: InputMaybe<Scalars['Int']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  machine_tags?: InputMaybe<Scalars['JSON']['input']>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaRelateToManyForCreateInput>;
  parent?: InputMaybe<Digitazationeverydaylife_TextUnitRelateToOneForCreateInput>;
  source?: InputMaybe<Digitazationeverydaylife_SourceRelateToOneForCreateInput>;
  tags?: InputMaybe<Scalars['JSON']['input']>;
  text_segment_similarity_id?: InputMaybe<Scalars['JSON']['input']>;
  vector?: InputMaybe<Scalars['JSON']['input']>;
};

export type Digitazationeverydaylife_TextUnitManyRelationFilter = {
  every?: InputMaybe<Digitazationeverydaylife_TextUnitWhereInput>;
  none?: InputMaybe<Digitazationeverydaylife_TextUnitWhereInput>;
  some?: InputMaybe<Digitazationeverydaylife_TextUnitWhereInput>;
};

export type Digitazationeverydaylife_TextUnitOrderByInput = {
  cluster?: InputMaybe<OrderDirection>;
  clusterProbability?: InputMaybe<OrderDirection>;
  content?: InputMaybe<OrderDirection>;
  date_i_o_me?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  indexInDocument?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
};

export type Digitazationeverydaylife_TextUnitRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Digitazationeverydaylife_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<Digitazationeverydaylife_TextUnitCreateInput>>;
};

export type Digitazationeverydaylife_TextUnitRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Digitazationeverydaylife_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<Digitazationeverydaylife_TextUnitCreateInput>>;
  disconnect?: InputMaybe<Array<Digitazationeverydaylife_TextUnitWhereUniqueInput>>;
  set?: InputMaybe<Array<Digitazationeverydaylife_TextUnitWhereUniqueInput>>;
};

export type Digitazationeverydaylife_TextUnitRelateToOneForCreateInput = {
  connect?: InputMaybe<Digitazationeverydaylife_TextUnitWhereUniqueInput>;
  create?: InputMaybe<Digitazationeverydaylife_TextUnitCreateInput>;
};

export type Digitazationeverydaylife_TextUnitRelateToOneForUpdateInput = {
  connect?: InputMaybe<Digitazationeverydaylife_TextUnitWhereUniqueInput>;
  create?: InputMaybe<Digitazationeverydaylife_TextUnitCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Digitazationeverydaylife_TextUnitUpdateArgs = {
  data: Digitazationeverydaylife_TextUnitUpdateInput;
  where: Digitazationeverydaylife_TextUnitWhereUniqueInput;
};

export type Digitazationeverydaylife_TextUnitUpdateInput = {
  cluster?: InputMaybe<Scalars['String']['input']>;
  clusterProbability?: InputMaybe<Scalars['Float']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  date_i_o_me?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Digitazationeverydaylife_DocumentRelateToOneForUpdateInput>;
  embedding?: InputMaybe<Scalars['JSON']['input']>;
  indexInDocument?: InputMaybe<Scalars['Int']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  machine_tags?: InputMaybe<Scalars['JSON']['input']>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaRelateToManyForUpdateInput>;
  parent?: InputMaybe<Digitazationeverydaylife_TextUnitRelateToOneForUpdateInput>;
  source?: InputMaybe<Digitazationeverydaylife_SourceRelateToOneForUpdateInput>;
  tags?: InputMaybe<Scalars['JSON']['input']>;
  text_segment_similarity_id?: InputMaybe<Scalars['JSON']['input']>;
  vector?: InputMaybe<Scalars['JSON']['input']>;
};

export type Digitazationeverydaylife_TextUnitWhereInput = {
  AND?: InputMaybe<Array<Digitazationeverydaylife_TextUnitWhereInput>>;
  NOT?: InputMaybe<Array<Digitazationeverydaylife_TextUnitWhereInput>>;
  OR?: InputMaybe<Array<Digitazationeverydaylife_TextUnitWhereInput>>;
  cluster?: InputMaybe<StringFilter>;
  clusterProbability?: InputMaybe<FloatNullableFilter>;
  content?: InputMaybe<StringFilter>;
  date_i_o_me?: InputMaybe<StringNullableFilter>;
  document?: InputMaybe<Digitazationeverydaylife_DocumentWhereInput>;
  id?: InputMaybe<IdFilter>;
  indexInDocument?: InputMaybe<IntFilter>;
  label?: InputMaybe<StringNullableFilter>;
  medias?: InputMaybe<Digitazationeverydaylife_MediaManyRelationFilter>;
  parent?: InputMaybe<Digitazationeverydaylife_TextUnitWhereInput>;
  source?: InputMaybe<Digitazationeverydaylife_SourceWhereInput>;
};

export type Digitazationeverydaylife_TextUnitWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type DataSetsInDataTasksQueryVariables = Exact<{ [key: string]: never; }>;


export type DataSetsInDataTasksQuery = { __typename?: 'Query', dataSets?: Array<{ __typename?: 'DataSet', id: string, name?: string | null, slug?: string | null, taskReset?: string | null, taskCheckFormat?: string | null, taskDataImport?: string | null, taskEmbeddings?: string | null, taskReductionClustering?: string | null, taskIndexation?: string | null, taskLogs?: any | null, taskExport?: string | null, originalData?: { __typename?: 'FileFieldOutput', filename: string, filesize: number, url: string } | null }> | null };

export type DataSetImportLogQueryVariables = Exact<{
  where: DataSetWhereUniqueInput;
}>;


export type DataSetImportLogQuery = { __typename?: 'Query', dataSet?: { __typename?: 'DataSet', extraFieldsSchema?: any | null, taskReset?: string | null, taskCheckFormat?: string | null, taskDataImport?: string | null, taskEmbeddings?: string | null, taskReductionClustering?: string | null, taskIndexation?: string | null, taskLogs?: any | null, taskExport?: string | null } | null };


export const DataSetsInDataTasksDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DataSetsInDataTasks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dataSets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"taskReset"}},{"kind":"Field","name":{"kind":"Name","value":"taskCheckFormat"}},{"kind":"Field","name":{"kind":"Name","value":"taskDataImport"}},{"kind":"Field","name":{"kind":"Name","value":"taskEmbeddings"}},{"kind":"Field","name":{"kind":"Name","value":"taskReductionClustering"}},{"kind":"Field","name":{"kind":"Name","value":"taskIndexation"}},{"kind":"Field","name":{"kind":"Name","value":"taskLogs"}},{"kind":"Field","name":{"kind":"Name","value":"taskExport"}},{"kind":"Field","name":{"kind":"Name","value":"originalData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"filesize"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]} as unknown as DocumentNode<DataSetsInDataTasksQuery, DataSetsInDataTasksQueryVariables>;
export const DataSetImportLogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DataSetImportLog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"where"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DataSetWhereUniqueInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dataSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"Variable","name":{"kind":"Name","value":"where"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"extraFieldsSchema"}},{"kind":"Field","name":{"kind":"Name","value":"taskReset"}},{"kind":"Field","name":{"kind":"Name","value":"taskCheckFormat"}},{"kind":"Field","name":{"kind":"Name","value":"taskDataImport"}},{"kind":"Field","name":{"kind":"Name","value":"taskEmbeddings"}},{"kind":"Field","name":{"kind":"Name","value":"taskReductionClustering"}},{"kind":"Field","name":{"kind":"Name","value":"taskIndexation"}},{"kind":"Field","name":{"kind":"Name","value":"taskLogs"}},{"kind":"Field","name":{"kind":"Name","value":"taskExport"}}]}}]}}]} as unknown as DocumentNode<DataSetImportLogQuery, DataSetImportLogQueryVariables>;