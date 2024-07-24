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

export type IntNullableFilter = {
  equals?: InputMaybe<Scalars['Int']['input']>;
  gt?: InputMaybe<Scalars['Int']['input']>;
  gte?: InputMaybe<Scalars['Int']['input']>;
  in?: InputMaybe<Array<Scalars['Int']['input']>>;
  lt?: InputMaybe<Scalars['Int']['input']>;
  lte?: InputMaybe<Scalars['Int']['input']>;
  not?: InputMaybe<IntNullableFilter>;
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
  createInitialUser: UserAuthenticationWithPasswordSuccess;
  createUser?: Maybe<User>;
  createUsers?: Maybe<Array<Maybe<User>>>;
  createWilliCollections?: Maybe<Array<Maybe<Willi_Collection>>>;
  createWilliDocuments?: Maybe<Array<Maybe<Willi_Document>>>;
  createWilliMedias?: Maybe<Array<Maybe<Willi_Media>>>;
  createWilliSources?: Maybe<Array<Maybe<Willi_Source>>>;
  createWilliTextUnits?: Maybe<Array<Maybe<Willi_TextUnit>>>;
  createwilli_Collection?: Maybe<Willi_Collection>;
  createwilli_Document?: Maybe<Willi_Document>;
  createwilli_Media?: Maybe<Willi_Media>;
  createwilli_Source?: Maybe<Willi_Source>;
  createwilli_TextUnit?: Maybe<Willi_TextUnit>;
  deleteContent?: Maybe<Content>;
  deleteContents?: Maybe<Array<Maybe<Content>>>;
  deleteDataSet?: Maybe<DataSet>;
  deleteDataSets?: Maybe<Array<Maybe<DataSet>>>;
  deleteUser?: Maybe<User>;
  deleteUsers?: Maybe<Array<Maybe<User>>>;
  deleteWilliCollections?: Maybe<Array<Maybe<Willi_Collection>>>;
  deleteWilliDocuments?: Maybe<Array<Maybe<Willi_Document>>>;
  deleteWilliMedias?: Maybe<Array<Maybe<Willi_Media>>>;
  deleteWilliSources?: Maybe<Array<Maybe<Willi_Source>>>;
  deleteWilliTextUnits?: Maybe<Array<Maybe<Willi_TextUnit>>>;
  deletewilli_Collection?: Maybe<Willi_Collection>;
  deletewilli_Document?: Maybe<Willi_Document>;
  deletewilli_Media?: Maybe<Willi_Media>;
  deletewilli_Source?: Maybe<Willi_Source>;
  deletewilli_TextUnit?: Maybe<Willi_TextUnit>;
  endSession: Scalars['Boolean']['output'];
  updateContent?: Maybe<Content>;
  updateContents?: Maybe<Array<Maybe<Content>>>;
  updateDataSet?: Maybe<DataSet>;
  updateDataSets?: Maybe<Array<Maybe<DataSet>>>;
  updateUser?: Maybe<User>;
  updateUsers?: Maybe<Array<Maybe<User>>>;
  updateWilliCollections?: Maybe<Array<Maybe<Willi_Collection>>>;
  updateWilliDocuments?: Maybe<Array<Maybe<Willi_Document>>>;
  updateWilliMedias?: Maybe<Array<Maybe<Willi_Media>>>;
  updateWilliSources?: Maybe<Array<Maybe<Willi_Source>>>;
  updateWilliTextUnits?: Maybe<Array<Maybe<Willi_TextUnit>>>;
  updatewilli_Collection?: Maybe<Willi_Collection>;
  updatewilli_Document?: Maybe<Willi_Document>;
  updatewilli_Media?: Maybe<Willi_Media>;
  updatewilli_Source?: Maybe<Willi_Source>;
  updatewilli_TextUnit?: Maybe<Willi_TextUnit>;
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


export type MutationCreateInitialUserArgs = {
  data: CreateInitialUserInput;
};


export type MutationCreateUserArgs = {
  data: UserCreateInput;
};


export type MutationCreateUsersArgs = {
  data: Array<UserCreateInput>;
};


export type MutationCreateWilliCollectionsArgs = {
  data: Array<Willi_CollectionCreateInput>;
};


export type MutationCreateWilliDocumentsArgs = {
  data: Array<Willi_DocumentCreateInput>;
};


export type MutationCreateWilliMediasArgs = {
  data: Array<Willi_MediaCreateInput>;
};


export type MutationCreateWilliSourcesArgs = {
  data: Array<Willi_SourceCreateInput>;
};


export type MutationCreateWilliTextUnitsArgs = {
  data: Array<Willi_TextUnitCreateInput>;
};


export type MutationCreatewilli_CollectionArgs = {
  data: Willi_CollectionCreateInput;
};


export type MutationCreatewilli_DocumentArgs = {
  data: Willi_DocumentCreateInput;
};


export type MutationCreatewilli_MediaArgs = {
  data: Willi_MediaCreateInput;
};


export type MutationCreatewilli_SourceArgs = {
  data: Willi_SourceCreateInput;
};


export type MutationCreatewilli_TextUnitArgs = {
  data: Willi_TextUnitCreateInput;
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


export type MutationDeleteUserArgs = {
  where: UserWhereUniqueInput;
};


export type MutationDeleteUsersArgs = {
  where: Array<UserWhereUniqueInput>;
};


export type MutationDeleteWilliCollectionsArgs = {
  where: Array<Willi_CollectionWhereUniqueInput>;
};


export type MutationDeleteWilliDocumentsArgs = {
  where: Array<Willi_DocumentWhereUniqueInput>;
};


export type MutationDeleteWilliMediasArgs = {
  where: Array<Willi_MediaWhereUniqueInput>;
};


export type MutationDeleteWilliSourcesArgs = {
  where: Array<Willi_SourceWhereUniqueInput>;
};


export type MutationDeleteWilliTextUnitsArgs = {
  where: Array<Willi_TextUnitWhereUniqueInput>;
};


export type MutationDeletewilli_CollectionArgs = {
  where: Willi_CollectionWhereUniqueInput;
};


export type MutationDeletewilli_DocumentArgs = {
  where: Willi_DocumentWhereUniqueInput;
};


export type MutationDeletewilli_MediaArgs = {
  where: Willi_MediaWhereUniqueInput;
};


export type MutationDeletewilli_SourceArgs = {
  where: Willi_SourceWhereUniqueInput;
};


export type MutationDeletewilli_TextUnitArgs = {
  where: Willi_TextUnitWhereUniqueInput;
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


export type MutationUpdateUserArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};


export type MutationUpdateUsersArgs = {
  data: Array<UserUpdateArgs>;
};


export type MutationUpdateWilliCollectionsArgs = {
  data: Array<Willi_CollectionUpdateArgs>;
};


export type MutationUpdateWilliDocumentsArgs = {
  data: Array<Willi_DocumentUpdateArgs>;
};


export type MutationUpdateWilliMediasArgs = {
  data: Array<Willi_MediaUpdateArgs>;
};


export type MutationUpdateWilliSourcesArgs = {
  data: Array<Willi_SourceUpdateArgs>;
};


export type MutationUpdateWilliTextUnitsArgs = {
  data: Array<Willi_TextUnitUpdateArgs>;
};


export type MutationUpdatewilli_CollectionArgs = {
  data: Willi_CollectionUpdateInput;
  where: Willi_CollectionWhereUniqueInput;
};


export type MutationUpdatewilli_DocumentArgs = {
  data: Willi_DocumentUpdateInput;
  where: Willi_DocumentWhereUniqueInput;
};


export type MutationUpdatewilli_MediaArgs = {
  data: Willi_MediaUpdateInput;
  where: Willi_MediaWhereUniqueInput;
};


export type MutationUpdatewilli_SourceArgs = {
  data: Willi_SourceUpdateInput;
  where: Willi_SourceWhereUniqueInput;
};


export type MutationUpdatewilli_TextUnitArgs = {
  data: Willi_TextUnitUpdateInput;
  where: Willi_TextUnitWhereUniqueInput;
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
  keystone: KeystoneMeta;
  user?: Maybe<User>;
  users?: Maybe<Array<User>>;
  usersCount?: Maybe<Scalars['Int']['output']>;
  williCollections?: Maybe<Array<Willi_Collection>>;
  williCollectionsCount?: Maybe<Scalars['Int']['output']>;
  williDocuments?: Maybe<Array<Willi_Document>>;
  williDocumentsCount?: Maybe<Scalars['Int']['output']>;
  williMedias?: Maybe<Array<Willi_Media>>;
  williMediasCount?: Maybe<Scalars['Int']['output']>;
  williSources?: Maybe<Array<Willi_Source>>;
  williSourcesCount?: Maybe<Scalars['Int']['output']>;
  williTextUnits?: Maybe<Array<Willi_TextUnit>>;
  williTextUnitsCount?: Maybe<Scalars['Int']['output']>;
  willi_Collection?: Maybe<Willi_Collection>;
  willi_Document?: Maybe<Willi_Document>;
  willi_Media?: Maybe<Willi_Media>;
  willi_Source?: Maybe<Willi_Source>;
  willi_TextUnit?: Maybe<Willi_TextUnit>;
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


export type QueryWilliCollectionsArgs = {
  cursor?: InputMaybe<Willi_CollectionWhereUniqueInput>;
  orderBy?: Array<Willi_CollectionOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_CollectionWhereInput;
};


export type QueryWilliCollectionsCountArgs = {
  where?: Willi_CollectionWhereInput;
};


export type QueryWilliDocumentsArgs = {
  cursor?: InputMaybe<Willi_DocumentWhereUniqueInput>;
  orderBy?: Array<Willi_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_DocumentWhereInput;
};


export type QueryWilliDocumentsCountArgs = {
  where?: Willi_DocumentWhereInput;
};


export type QueryWilliMediasArgs = {
  cursor?: InputMaybe<Willi_MediaWhereUniqueInput>;
  orderBy?: Array<Willi_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_MediaWhereInput;
};


export type QueryWilliMediasCountArgs = {
  where?: Willi_MediaWhereInput;
};


export type QueryWilliSourcesArgs = {
  cursor?: InputMaybe<Willi_SourceWhereUniqueInput>;
  orderBy?: Array<Willi_SourceOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_SourceWhereInput;
};


export type QueryWilliSourcesCountArgs = {
  where?: Willi_SourceWhereInput;
};


export type QueryWilliTextUnitsArgs = {
  cursor?: InputMaybe<Willi_TextUnitWhereUniqueInput>;
  orderBy?: Array<Willi_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_TextUnitWhereInput;
};


export type QueryWilliTextUnitsCountArgs = {
  where?: Willi_TextUnitWhereInput;
};


export type QueryWilli_CollectionArgs = {
  where: Willi_CollectionWhereUniqueInput;
};


export type QueryWilli_DocumentArgs = {
  where: Willi_DocumentWhereUniqueInput;
};


export type QueryWilli_MediaArgs = {
  where: Willi_MediaWhereUniqueInput;
};


export type QueryWilli_SourceArgs = {
  where: Willi_SourceWhereUniqueInput;
};


export type QueryWilli_TextUnitArgs = {
  where: Willi_TextUnitWhereUniqueInput;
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

export type Willi_Collection = {
  __typename?: 'willi_Collection';
  audience?: Maybe<Scalars['String']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  contents?: Maybe<Scalars['JSON']['output']>;
  date?: Maybe<Scalars['String']['output']>;
  dates?: Maybe<Scalars['JSON']['output']>;
  datetime?: Maybe<Scalars['DateTime']['output']>;
  datetimes?: Maybe<Scalars['JSON']['output']>;
  documents?: Maybe<Array<Willi_Document>>;
  documentsCount?: Maybe<Scalars['Int']['output']>;
  float?: Maybe<Scalars['Float']['output']>;
  floats?: Maybe<Scalars['JSON']['output']>;
  genre?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  id_nr?: Maybe<Scalars['String']['output']>;
  integer?: Maybe<Scalars['Int']['output']>;
  integers?: Maybe<Scalars['JSON']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  language?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Willi_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  project_tags?: Maybe<Scalars['JSON']['output']>;
  text?: Maybe<Scalars['String']['output']>;
  texts?: Maybe<Scalars['JSON']['output']>;
  url?: Maybe<Scalars['String']['output']>;
  urls?: Maybe<Scalars['JSON']['output']>;
};


export type Willi_CollectionDocumentsArgs = {
  cursor?: InputMaybe<Willi_DocumentWhereUniqueInput>;
  orderBy?: Array<Willi_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_DocumentWhereInput;
};


export type Willi_CollectionDocumentsCountArgs = {
  where?: Willi_DocumentWhereInput;
};


export type Willi_CollectionMediasArgs = {
  cursor?: InputMaybe<Willi_MediaWhereUniqueInput>;
  orderBy?: Array<Willi_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_MediaWhereInput;
};


export type Willi_CollectionMediasCountArgs = {
  where?: Willi_MediaWhereInput;
};

export type Willi_CollectionCreateInput = {
  audience?: InputMaybe<Scalars['String']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  contents?: InputMaybe<Scalars['JSON']['input']>;
  date?: InputMaybe<Scalars['String']['input']>;
  dates?: InputMaybe<Scalars['JSON']['input']>;
  datetime?: InputMaybe<Scalars['DateTime']['input']>;
  datetimes?: InputMaybe<Scalars['JSON']['input']>;
  documents?: InputMaybe<Willi_DocumentRelateToManyForCreateInput>;
  float?: InputMaybe<Scalars['Float']['input']>;
  floats?: InputMaybe<Scalars['JSON']['input']>;
  genre?: InputMaybe<Scalars['String']['input']>;
  id_nr?: InputMaybe<Scalars['String']['input']>;
  integer?: InputMaybe<Scalars['Int']['input']>;
  integers?: InputMaybe<Scalars['JSON']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willi_MediaRelateToManyForCreateInput>;
  project_tags?: InputMaybe<Scalars['JSON']['input']>;
  text?: InputMaybe<Scalars['String']['input']>;
  texts?: InputMaybe<Scalars['JSON']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  urls?: InputMaybe<Scalars['JSON']['input']>;
};

export type Willi_CollectionManyRelationFilter = {
  every?: InputMaybe<Willi_CollectionWhereInput>;
  none?: InputMaybe<Willi_CollectionWhereInput>;
  some?: InputMaybe<Willi_CollectionWhereInput>;
};

export type Willi_CollectionOrderByInput = {
  audience?: InputMaybe<OrderDirection>;
  content?: InputMaybe<OrderDirection>;
  date?: InputMaybe<OrderDirection>;
  datetime?: InputMaybe<OrderDirection>;
  float?: InputMaybe<OrderDirection>;
  genre?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  id_nr?: InputMaybe<OrderDirection>;
  integer?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  language?: InputMaybe<OrderDirection>;
  text?: InputMaybe<OrderDirection>;
  url?: InputMaybe<OrderDirection>;
};

export type Willi_CollectionRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Willi_CollectionWhereUniqueInput>>;
  create?: InputMaybe<Array<Willi_CollectionCreateInput>>;
};

export type Willi_CollectionRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Willi_CollectionWhereUniqueInput>>;
  create?: InputMaybe<Array<Willi_CollectionCreateInput>>;
  disconnect?: InputMaybe<Array<Willi_CollectionWhereUniqueInput>>;
  set?: InputMaybe<Array<Willi_CollectionWhereUniqueInput>>;
};

export type Willi_CollectionRelateToOneForCreateInput = {
  connect?: InputMaybe<Willi_CollectionWhereUniqueInput>;
  create?: InputMaybe<Willi_CollectionCreateInput>;
};

export type Willi_CollectionRelateToOneForUpdateInput = {
  connect?: InputMaybe<Willi_CollectionWhereUniqueInput>;
  create?: InputMaybe<Willi_CollectionCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Willi_CollectionUpdateArgs = {
  data: Willi_CollectionUpdateInput;
  where: Willi_CollectionWhereUniqueInput;
};

export type Willi_CollectionUpdateInput = {
  audience?: InputMaybe<Scalars['String']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  contents?: InputMaybe<Scalars['JSON']['input']>;
  date?: InputMaybe<Scalars['String']['input']>;
  dates?: InputMaybe<Scalars['JSON']['input']>;
  datetime?: InputMaybe<Scalars['DateTime']['input']>;
  datetimes?: InputMaybe<Scalars['JSON']['input']>;
  documents?: InputMaybe<Willi_DocumentRelateToManyForUpdateInput>;
  float?: InputMaybe<Scalars['Float']['input']>;
  floats?: InputMaybe<Scalars['JSON']['input']>;
  genre?: InputMaybe<Scalars['String']['input']>;
  id_nr?: InputMaybe<Scalars['String']['input']>;
  integer?: InputMaybe<Scalars['Int']['input']>;
  integers?: InputMaybe<Scalars['JSON']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willi_MediaRelateToManyForUpdateInput>;
  project_tags?: InputMaybe<Scalars['JSON']['input']>;
  text?: InputMaybe<Scalars['String']['input']>;
  texts?: InputMaybe<Scalars['JSON']['input']>;
  url?: InputMaybe<Scalars['String']['input']>;
  urls?: InputMaybe<Scalars['JSON']['input']>;
};

export type Willi_CollectionWhereInput = {
  AND?: InputMaybe<Array<Willi_CollectionWhereInput>>;
  NOT?: InputMaybe<Array<Willi_CollectionWhereInput>>;
  OR?: InputMaybe<Array<Willi_CollectionWhereInput>>;
  audience?: InputMaybe<StringNullableFilter>;
  content?: InputMaybe<StringNullableFilter>;
  date?: InputMaybe<StringNullableFilter>;
  datetime?: InputMaybe<DateTimeNullableFilter>;
  documents?: InputMaybe<Willi_DocumentManyRelationFilter>;
  float?: InputMaybe<FloatNullableFilter>;
  genre?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<IdFilter>;
  id_nr?: InputMaybe<StringNullableFilter>;
  integer?: InputMaybe<IntNullableFilter>;
  label?: InputMaybe<StringNullableFilter>;
  language?: InputMaybe<StringNullableFilter>;
  medias?: InputMaybe<Willi_MediaManyRelationFilter>;
  text?: InputMaybe<StringNullableFilter>;
  url?: InputMaybe<StringNullableFilter>;
};

export type Willi_CollectionWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Willi_Document = {
  __typename?: 'willi_Document';
  collection?: Maybe<Willi_Collection>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Willi_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  project_start?: Maybe<Scalars['String']['output']>;
  textUnits?: Maybe<Array<Willi_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
};


export type Willi_DocumentMediasArgs = {
  cursor?: InputMaybe<Willi_MediaWhereUniqueInput>;
  orderBy?: Array<Willi_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_MediaWhereInput;
};


export type Willi_DocumentMediasCountArgs = {
  where?: Willi_MediaWhereInput;
};


export type Willi_DocumentTextUnitsArgs = {
  cursor?: InputMaybe<Willi_TextUnitWhereUniqueInput>;
  orderBy?: Array<Willi_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_TextUnitWhereInput;
};


export type Willi_DocumentTextUnitsCountArgs = {
  where?: Willi_TextUnitWhereInput;
};

export type Willi_DocumentCreateInput = {
  collection?: InputMaybe<Willi_CollectionRelateToOneForCreateInput>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willi_MediaRelateToManyForCreateInput>;
  project_start?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<Willi_TextUnitRelateToManyForCreateInput>;
};

export type Willi_DocumentManyRelationFilter = {
  every?: InputMaybe<Willi_DocumentWhereInput>;
  none?: InputMaybe<Willi_DocumentWhereInput>;
  some?: InputMaybe<Willi_DocumentWhereInput>;
};

export type Willi_DocumentOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  project_start?: InputMaybe<OrderDirection>;
};

export type Willi_DocumentRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Willi_DocumentWhereUniqueInput>>;
  create?: InputMaybe<Array<Willi_DocumentCreateInput>>;
};

export type Willi_DocumentRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Willi_DocumentWhereUniqueInput>>;
  create?: InputMaybe<Array<Willi_DocumentCreateInput>>;
  disconnect?: InputMaybe<Array<Willi_DocumentWhereUniqueInput>>;
  set?: InputMaybe<Array<Willi_DocumentWhereUniqueInput>>;
};

export type Willi_DocumentRelateToOneForCreateInput = {
  connect?: InputMaybe<Willi_DocumentWhereUniqueInput>;
  create?: InputMaybe<Willi_DocumentCreateInput>;
};

export type Willi_DocumentRelateToOneForUpdateInput = {
  connect?: InputMaybe<Willi_DocumentWhereUniqueInput>;
  create?: InputMaybe<Willi_DocumentCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Willi_DocumentUpdateArgs = {
  data: Willi_DocumentUpdateInput;
  where: Willi_DocumentWhereUniqueInput;
};

export type Willi_DocumentUpdateInput = {
  collection?: InputMaybe<Willi_CollectionRelateToOneForUpdateInput>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willi_MediaRelateToManyForUpdateInput>;
  project_start?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<Willi_TextUnitRelateToManyForUpdateInput>;
};

export type Willi_DocumentWhereInput = {
  AND?: InputMaybe<Array<Willi_DocumentWhereInput>>;
  NOT?: InputMaybe<Array<Willi_DocumentWhereInput>>;
  OR?: InputMaybe<Array<Willi_DocumentWhereInput>>;
  collection?: InputMaybe<Willi_CollectionWhereInput>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringNullableFilter>;
  medias?: InputMaybe<Willi_MediaManyRelationFilter>;
  project_start?: InputMaybe<StringNullableFilter>;
  textUnits?: InputMaybe<Willi_TextUnitManyRelationFilter>;
};

export type Willi_DocumentWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Willi_Media = {
  __typename?: 'willi_Media';
  alt?: Maybe<Scalars['String']['output']>;
  collections?: Maybe<Array<Willi_Collection>>;
  collectionsCount?: Maybe<Scalars['Int']['output']>;
  documents?: Maybe<Array<Willi_Document>>;
  documentsCount?: Maybe<Scalars['Int']['output']>;
  filepath?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  sources?: Maybe<Array<Willi_Source>>;
  sourcesCount?: Maybe<Scalars['Int']['output']>;
  textUnits?: Maybe<Array<Willi_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};


export type Willi_MediaCollectionsArgs = {
  cursor?: InputMaybe<Willi_CollectionWhereUniqueInput>;
  orderBy?: Array<Willi_CollectionOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_CollectionWhereInput;
};


export type Willi_MediaCollectionsCountArgs = {
  where?: Willi_CollectionWhereInput;
};


export type Willi_MediaDocumentsArgs = {
  cursor?: InputMaybe<Willi_DocumentWhereUniqueInput>;
  orderBy?: Array<Willi_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_DocumentWhereInput;
};


export type Willi_MediaDocumentsCountArgs = {
  where?: Willi_DocumentWhereInput;
};


export type Willi_MediaSourcesArgs = {
  cursor?: InputMaybe<Willi_SourceWhereUniqueInput>;
  orderBy?: Array<Willi_SourceOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_SourceWhereInput;
};


export type Willi_MediaSourcesCountArgs = {
  where?: Willi_SourceWhereInput;
};


export type Willi_MediaTextUnitsArgs = {
  cursor?: InputMaybe<Willi_TextUnitWhereUniqueInput>;
  orderBy?: Array<Willi_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_TextUnitWhereInput;
};


export type Willi_MediaTextUnitsCountArgs = {
  where?: Willi_TextUnitWhereInput;
};

export type Willi_MediaCreateInput = {
  alt?: InputMaybe<Scalars['String']['input']>;
  collections?: InputMaybe<Willi_CollectionRelateToManyForCreateInput>;
  documents?: InputMaybe<Willi_DocumentRelateToManyForCreateInput>;
  filepath?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  sources?: InputMaybe<Willi_SourceRelateToManyForCreateInput>;
  textUnits?: InputMaybe<Willi_TextUnitRelateToManyForCreateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Willi_MediaManyRelationFilter = {
  every?: InputMaybe<Willi_MediaWhereInput>;
  none?: InputMaybe<Willi_MediaWhereInput>;
  some?: InputMaybe<Willi_MediaWhereInput>;
};

export type Willi_MediaOrderByInput = {
  alt?: InputMaybe<OrderDirection>;
  filepath?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  type?: InputMaybe<OrderDirection>;
};

export type Willi_MediaRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Willi_MediaWhereUniqueInput>>;
  create?: InputMaybe<Array<Willi_MediaCreateInput>>;
};

export type Willi_MediaRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Willi_MediaWhereUniqueInput>>;
  create?: InputMaybe<Array<Willi_MediaCreateInput>>;
  disconnect?: InputMaybe<Array<Willi_MediaWhereUniqueInput>>;
  set?: InputMaybe<Array<Willi_MediaWhereUniqueInput>>;
};

export type Willi_MediaUpdateArgs = {
  data: Willi_MediaUpdateInput;
  where: Willi_MediaWhereUniqueInput;
};

export type Willi_MediaUpdateInput = {
  alt?: InputMaybe<Scalars['String']['input']>;
  collections?: InputMaybe<Willi_CollectionRelateToManyForUpdateInput>;
  documents?: InputMaybe<Willi_DocumentRelateToManyForUpdateInput>;
  filepath?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  sources?: InputMaybe<Willi_SourceRelateToManyForUpdateInput>;
  textUnits?: InputMaybe<Willi_TextUnitRelateToManyForUpdateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Willi_MediaWhereInput = {
  AND?: InputMaybe<Array<Willi_MediaWhereInput>>;
  NOT?: InputMaybe<Array<Willi_MediaWhereInput>>;
  OR?: InputMaybe<Array<Willi_MediaWhereInput>>;
  alt?: InputMaybe<StringNullableFilter>;
  collections?: InputMaybe<Willi_CollectionManyRelationFilter>;
  documents?: InputMaybe<Willi_DocumentManyRelationFilter>;
  filepath?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringNullableFilter>;
  sources?: InputMaybe<Willi_SourceManyRelationFilter>;
  textUnits?: InputMaybe<Willi_TextUnitManyRelationFilter>;
  type?: InputMaybe<StringNullableFilter>;
};

export type Willi_MediaWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Willi_Source = {
  __typename?: 'willi_Source';
  age?: Maybe<Scalars['Int']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  date_of_birth?: Maybe<Scalars['String']['output']>;
  gender?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Willi_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  textUnits?: Maybe<Array<Willi_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};


export type Willi_SourceMediasArgs = {
  cursor?: InputMaybe<Willi_MediaWhereUniqueInput>;
  orderBy?: Array<Willi_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_MediaWhereInput;
};


export type Willi_SourceMediasCountArgs = {
  where?: Willi_MediaWhereInput;
};


export type Willi_SourceTextUnitsArgs = {
  cursor?: InputMaybe<Willi_TextUnitWhereUniqueInput>;
  orderBy?: Array<Willi_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_TextUnitWhereInput;
};


export type Willi_SourceTextUnitsCountArgs = {
  where?: Willi_TextUnitWhereInput;
};

export type Willi_SourceCreateInput = {
  age?: InputMaybe<Scalars['Int']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  date_of_birth?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willi_MediaRelateToManyForCreateInput>;
  textUnits?: InputMaybe<Willi_TextUnitRelateToManyForCreateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Willi_SourceManyRelationFilter = {
  every?: InputMaybe<Willi_SourceWhereInput>;
  none?: InputMaybe<Willi_SourceWhereInput>;
  some?: InputMaybe<Willi_SourceWhereInput>;
};

export type Willi_SourceOrderByInput = {
  age?: InputMaybe<OrderDirection>;
  city?: InputMaybe<OrderDirection>;
  country?: InputMaybe<OrderDirection>;
  date_of_birth?: InputMaybe<OrderDirection>;
  gender?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  type?: InputMaybe<OrderDirection>;
};

export type Willi_SourceRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Willi_SourceWhereUniqueInput>>;
  create?: InputMaybe<Array<Willi_SourceCreateInput>>;
};

export type Willi_SourceRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Willi_SourceWhereUniqueInput>>;
  create?: InputMaybe<Array<Willi_SourceCreateInput>>;
  disconnect?: InputMaybe<Array<Willi_SourceWhereUniqueInput>>;
  set?: InputMaybe<Array<Willi_SourceWhereUniqueInput>>;
};

export type Willi_SourceRelateToOneForCreateInput = {
  connect?: InputMaybe<Willi_SourceWhereUniqueInput>;
  create?: InputMaybe<Willi_SourceCreateInput>;
};

export type Willi_SourceRelateToOneForUpdateInput = {
  connect?: InputMaybe<Willi_SourceWhereUniqueInput>;
  create?: InputMaybe<Willi_SourceCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Willi_SourceUpdateArgs = {
  data: Willi_SourceUpdateInput;
  where: Willi_SourceWhereUniqueInput;
};

export type Willi_SourceUpdateInput = {
  age?: InputMaybe<Scalars['Int']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  date_of_birth?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willi_MediaRelateToManyForUpdateInput>;
  textUnits?: InputMaybe<Willi_TextUnitRelateToManyForUpdateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Willi_SourceWhereInput = {
  AND?: InputMaybe<Array<Willi_SourceWhereInput>>;
  NOT?: InputMaybe<Array<Willi_SourceWhereInput>>;
  OR?: InputMaybe<Array<Willi_SourceWhereInput>>;
  age?: InputMaybe<IntNullableFilter>;
  city?: InputMaybe<StringNullableFilter>;
  country?: InputMaybe<StringNullableFilter>;
  date_of_birth?: InputMaybe<StringNullableFilter>;
  gender?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringNullableFilter>;
  medias?: InputMaybe<Willi_MediaManyRelationFilter>;
  textUnits?: InputMaybe<Willi_TextUnitManyRelationFilter>;
  type?: InputMaybe<StringNullableFilter>;
};

export type Willi_SourceWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Willi_TextUnit = {
  __typename?: 'willi_TextUnit';
  cluster?: Maybe<Scalars['String']['output']>;
  clusterProbability?: Maybe<Scalars['Float']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  document?: Maybe<Willi_Document>;
  embedding?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  indexInDocument?: Maybe<Scalars['Int']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Willi_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  parent?: Maybe<Willi_TextUnit>;
  source?: Maybe<Willi_Source>;
  tags?: Maybe<Scalars['JSON']['output']>;
  vector?: Maybe<Scalars['JSON']['output']>;
};


export type Willi_TextUnitMediasArgs = {
  cursor?: InputMaybe<Willi_MediaWhereUniqueInput>;
  orderBy?: Array<Willi_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willi_MediaWhereInput;
};


export type Willi_TextUnitMediasCountArgs = {
  where?: Willi_MediaWhereInput;
};

export type Willi_TextUnitCreateInput = {
  cluster?: InputMaybe<Scalars['String']['input']>;
  clusterProbability?: InputMaybe<Scalars['Float']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Willi_DocumentRelateToOneForCreateInput>;
  embedding?: InputMaybe<Scalars['JSON']['input']>;
  indexInDocument?: InputMaybe<Scalars['Int']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willi_MediaRelateToManyForCreateInput>;
  parent?: InputMaybe<Willi_TextUnitRelateToOneForCreateInput>;
  source?: InputMaybe<Willi_SourceRelateToOneForCreateInput>;
  tags?: InputMaybe<Scalars['JSON']['input']>;
  vector?: InputMaybe<Scalars['JSON']['input']>;
};

export type Willi_TextUnitManyRelationFilter = {
  every?: InputMaybe<Willi_TextUnitWhereInput>;
  none?: InputMaybe<Willi_TextUnitWhereInput>;
  some?: InputMaybe<Willi_TextUnitWhereInput>;
};

export type Willi_TextUnitOrderByInput = {
  cluster?: InputMaybe<OrderDirection>;
  clusterProbability?: InputMaybe<OrderDirection>;
  content?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  indexInDocument?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
};

export type Willi_TextUnitRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Willi_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<Willi_TextUnitCreateInput>>;
};

export type Willi_TextUnitRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Willi_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<Willi_TextUnitCreateInput>>;
  disconnect?: InputMaybe<Array<Willi_TextUnitWhereUniqueInput>>;
  set?: InputMaybe<Array<Willi_TextUnitWhereUniqueInput>>;
};

export type Willi_TextUnitRelateToOneForCreateInput = {
  connect?: InputMaybe<Willi_TextUnitWhereUniqueInput>;
  create?: InputMaybe<Willi_TextUnitCreateInput>;
};

export type Willi_TextUnitRelateToOneForUpdateInput = {
  connect?: InputMaybe<Willi_TextUnitWhereUniqueInput>;
  create?: InputMaybe<Willi_TextUnitCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Willi_TextUnitUpdateArgs = {
  data: Willi_TextUnitUpdateInput;
  where: Willi_TextUnitWhereUniqueInput;
};

export type Willi_TextUnitUpdateInput = {
  cluster?: InputMaybe<Scalars['String']['input']>;
  clusterProbability?: InputMaybe<Scalars['Float']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Willi_DocumentRelateToOneForUpdateInput>;
  embedding?: InputMaybe<Scalars['JSON']['input']>;
  indexInDocument?: InputMaybe<Scalars['Int']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willi_MediaRelateToManyForUpdateInput>;
  parent?: InputMaybe<Willi_TextUnitRelateToOneForUpdateInput>;
  source?: InputMaybe<Willi_SourceRelateToOneForUpdateInput>;
  tags?: InputMaybe<Scalars['JSON']['input']>;
  vector?: InputMaybe<Scalars['JSON']['input']>;
};

export type Willi_TextUnitWhereInput = {
  AND?: InputMaybe<Array<Willi_TextUnitWhereInput>>;
  NOT?: InputMaybe<Array<Willi_TextUnitWhereInput>>;
  OR?: InputMaybe<Array<Willi_TextUnitWhereInput>>;
  cluster?: InputMaybe<StringFilter>;
  clusterProbability?: InputMaybe<FloatNullableFilter>;
  content?: InputMaybe<StringFilter>;
  document?: InputMaybe<Willi_DocumentWhereInput>;
  id?: InputMaybe<IdFilter>;
  indexInDocument?: InputMaybe<IntFilter>;
  label?: InputMaybe<StringNullableFilter>;
  medias?: InputMaybe<Willi_MediaManyRelationFilter>;
  parent?: InputMaybe<Willi_TextUnitWhereInput>;
  source?: InputMaybe<Willi_SourceWhereInput>;
};

export type Willi_TextUnitWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type AuthenticateUserWithPasswordMutationVariables = Exact<{
  login: Scalars['String']['input'];
  password: Scalars['String']['input'];
}>;


export type AuthenticateUserWithPasswordMutation = { __typename?: 'Mutation', authenticateUserWithPassword?: { __typename?: 'UserAuthenticationWithPasswordFailure', message: string } | { __typename?: 'UserAuthenticationWithPasswordSuccess', sessionToken: string, item: { __typename?: 'User', name?: string | null } } | null };

export type Update_TextUnitMutationVariables = Exact<{
  where: Willi_TextUnitWhereUniqueInput;
  data: Willi_TextUnitUpdateInput;
}>;


export type Update_TextUnitMutation = { __typename?: 'Mutation', updatewilli_TextUnit?: { __typename?: 'willi_TextUnit', tags?: any | null } | null };


export const AuthenticateUserWithPasswordDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"AuthenticateUserWithPassword"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"login"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"password"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"authenticateUserWithPassword"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"name"},"value":{"kind":"Variable","name":{"kind":"Name","value":"login"}}},{"kind":"Argument","name":{"kind":"Name","value":"password"},"value":{"kind":"Variable","name":{"kind":"Name","value":"password"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"UserAuthenticationWithPasswordSuccess"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"sessionToken"}},{"kind":"Field","name":{"kind":"Name","value":"item"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}}]}}]}},{"kind":"InlineFragment","typeCondition":{"kind":"NamedType","name":{"kind":"Name","value":"UserAuthenticationWithPasswordFailure"}},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"message"}}]}}]}}]}}]} as unknown as DocumentNode<AuthenticateUserWithPasswordMutation, AuthenticateUserWithPasswordMutationVariables>;
export const Update_TextUnitDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"mutation","name":{"kind":"Name","value":"Update_TextUnit"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"where"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"willi_TextUnitWhereUniqueInput"}}}},{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"data"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"willi_TextUnitUpdateInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"updatewilli_TextUnit"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"Variable","name":{"kind":"Name","value":"where"}}},{"kind":"Argument","name":{"kind":"Name","value":"data"},"value":{"kind":"Variable","name":{"kind":"Name","value":"data"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"tags"}}]}}]}}]} as unknown as DocumentNode<Update_TextUnitMutation, Update_TextUnitMutationVariables>;