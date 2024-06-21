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
  status?: Maybe<Scalars['Int']['output']>;
  taskCheckFormat?: Maybe<Scalars['String']['output']>;
  taskDataImport?: Maybe<Scalars['String']['output']>;
  taskEmbeddings?: Maybe<Scalars['String']['output']>;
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
  status?: InputMaybe<Scalars['Int']['input']>;
  taskCheckFormat?: InputMaybe<Scalars['String']['input']>;
  taskDataImport?: InputMaybe<Scalars['String']['input']>;
  taskEmbeddings?: InputMaybe<Scalars['String']['input']>;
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
  status?: InputMaybe<OrderDirection>;
  taskCheckFormat?: InputMaybe<OrderDirection>;
  taskDataImport?: InputMaybe<OrderDirection>;
  taskEmbeddings?: InputMaybe<OrderDirection>;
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
  status?: InputMaybe<Scalars['Int']['input']>;
  taskCheckFormat?: InputMaybe<Scalars['String']['input']>;
  taskDataImport?: InputMaybe<Scalars['String']['input']>;
  taskEmbeddings?: InputMaybe<Scalars['String']['input']>;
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
  status?: InputMaybe<IntNullableFilter>;
  taskCheckFormat?: InputMaybe<StringNullableFilter>;
  taskDataImport?: InputMaybe<StringNullableFilter>;
  taskEmbeddings?: InputMaybe<StringNullableFilter>;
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
  createTestCollections?: Maybe<Array<Maybe<Test_Collection>>>;
  createTestDocuments?: Maybe<Array<Maybe<Test_Document>>>;
  createTestMedias?: Maybe<Array<Maybe<Test_Media>>>;
  createTestSources?: Maybe<Array<Maybe<Test_Source>>>;
  createTestTextUnits?: Maybe<Array<Maybe<Test_TextUnit>>>;
  createUser?: Maybe<User>;
  createUsers?: Maybe<Array<Maybe<User>>>;
  createtest_Collection?: Maybe<Test_Collection>;
  createtest_Document?: Maybe<Test_Document>;
  createtest_Media?: Maybe<Test_Media>;
  createtest_Source?: Maybe<Test_Source>;
  createtest_TextUnit?: Maybe<Test_TextUnit>;
  deleteContent?: Maybe<Content>;
  deleteContents?: Maybe<Array<Maybe<Content>>>;
  deleteDataSet?: Maybe<DataSet>;
  deleteDataSets?: Maybe<Array<Maybe<DataSet>>>;
  deleteTestCollections?: Maybe<Array<Maybe<Test_Collection>>>;
  deleteTestDocuments?: Maybe<Array<Maybe<Test_Document>>>;
  deleteTestMedias?: Maybe<Array<Maybe<Test_Media>>>;
  deleteTestSources?: Maybe<Array<Maybe<Test_Source>>>;
  deleteTestTextUnits?: Maybe<Array<Maybe<Test_TextUnit>>>;
  deleteUser?: Maybe<User>;
  deleteUsers?: Maybe<Array<Maybe<User>>>;
  deletetest_Collection?: Maybe<Test_Collection>;
  deletetest_Document?: Maybe<Test_Document>;
  deletetest_Media?: Maybe<Test_Media>;
  deletetest_Source?: Maybe<Test_Source>;
  deletetest_TextUnit?: Maybe<Test_TextUnit>;
  endSession: Scalars['Boolean']['output'];
  updateContent?: Maybe<Content>;
  updateContents?: Maybe<Array<Maybe<Content>>>;
  updateDataSet?: Maybe<DataSet>;
  updateDataSets?: Maybe<Array<Maybe<DataSet>>>;
  updateTestCollections?: Maybe<Array<Maybe<Test_Collection>>>;
  updateTestDocuments?: Maybe<Array<Maybe<Test_Document>>>;
  updateTestMedias?: Maybe<Array<Maybe<Test_Media>>>;
  updateTestSources?: Maybe<Array<Maybe<Test_Source>>>;
  updateTestTextUnits?: Maybe<Array<Maybe<Test_TextUnit>>>;
  updateUser?: Maybe<User>;
  updateUsers?: Maybe<Array<Maybe<User>>>;
  updatetest_Collection?: Maybe<Test_Collection>;
  updatetest_Document?: Maybe<Test_Document>;
  updatetest_Media?: Maybe<Test_Media>;
  updatetest_Source?: Maybe<Test_Source>;
  updatetest_TextUnit?: Maybe<Test_TextUnit>;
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


export type MutationCreateTestCollectionsArgs = {
  data: Array<Test_CollectionCreateInput>;
};


export type MutationCreateTestDocumentsArgs = {
  data: Array<Test_DocumentCreateInput>;
};


export type MutationCreateTestMediasArgs = {
  data: Array<Test_MediaCreateInput>;
};


export type MutationCreateTestSourcesArgs = {
  data: Array<Test_SourceCreateInput>;
};


export type MutationCreateTestTextUnitsArgs = {
  data: Array<Test_TextUnitCreateInput>;
};


export type MutationCreateUserArgs = {
  data: UserCreateInput;
};


export type MutationCreateUsersArgs = {
  data: Array<UserCreateInput>;
};


export type MutationCreatetest_CollectionArgs = {
  data: Test_CollectionCreateInput;
};


export type MutationCreatetest_DocumentArgs = {
  data: Test_DocumentCreateInput;
};


export type MutationCreatetest_MediaArgs = {
  data: Test_MediaCreateInput;
};


export type MutationCreatetest_SourceArgs = {
  data: Test_SourceCreateInput;
};


export type MutationCreatetest_TextUnitArgs = {
  data: Test_TextUnitCreateInput;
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


export type MutationDeleteTestCollectionsArgs = {
  where: Array<Test_CollectionWhereUniqueInput>;
};


export type MutationDeleteTestDocumentsArgs = {
  where: Array<Test_DocumentWhereUniqueInput>;
};


export type MutationDeleteTestMediasArgs = {
  where: Array<Test_MediaWhereUniqueInput>;
};


export type MutationDeleteTestSourcesArgs = {
  where: Array<Test_SourceWhereUniqueInput>;
};


export type MutationDeleteTestTextUnitsArgs = {
  where: Array<Test_TextUnitWhereUniqueInput>;
};


export type MutationDeleteUserArgs = {
  where: UserWhereUniqueInput;
};


export type MutationDeleteUsersArgs = {
  where: Array<UserWhereUniqueInput>;
};


export type MutationDeletetest_CollectionArgs = {
  where: Test_CollectionWhereUniqueInput;
};


export type MutationDeletetest_DocumentArgs = {
  where: Test_DocumentWhereUniqueInput;
};


export type MutationDeletetest_MediaArgs = {
  where: Test_MediaWhereUniqueInput;
};


export type MutationDeletetest_SourceArgs = {
  where: Test_SourceWhereUniqueInput;
};


export type MutationDeletetest_TextUnitArgs = {
  where: Test_TextUnitWhereUniqueInput;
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


export type MutationUpdateTestCollectionsArgs = {
  data: Array<Test_CollectionUpdateArgs>;
};


export type MutationUpdateTestDocumentsArgs = {
  data: Array<Test_DocumentUpdateArgs>;
};


export type MutationUpdateTestMediasArgs = {
  data: Array<Test_MediaUpdateArgs>;
};


export type MutationUpdateTestSourcesArgs = {
  data: Array<Test_SourceUpdateArgs>;
};


export type MutationUpdateTestTextUnitsArgs = {
  data: Array<Test_TextUnitUpdateArgs>;
};


export type MutationUpdateUserArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};


export type MutationUpdateUsersArgs = {
  data: Array<UserUpdateArgs>;
};


export type MutationUpdatetest_CollectionArgs = {
  data: Test_CollectionUpdateInput;
  where: Test_CollectionWhereUniqueInput;
};


export type MutationUpdatetest_DocumentArgs = {
  data: Test_DocumentUpdateInput;
  where: Test_DocumentWhereUniqueInput;
};


export type MutationUpdatetest_MediaArgs = {
  data: Test_MediaUpdateInput;
  where: Test_MediaWhereUniqueInput;
};


export type MutationUpdatetest_SourceArgs = {
  data: Test_SourceUpdateInput;
  where: Test_SourceWhereUniqueInput;
};


export type MutationUpdatetest_TextUnitArgs = {
  data: Test_TextUnitUpdateInput;
  where: Test_TextUnitWhereUniqueInput;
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
  testCollections?: Maybe<Array<Test_Collection>>;
  testCollectionsCount?: Maybe<Scalars['Int']['output']>;
  testDocuments?: Maybe<Array<Test_Document>>;
  testDocumentsCount?: Maybe<Scalars['Int']['output']>;
  testMedias?: Maybe<Array<Test_Media>>;
  testMediasCount?: Maybe<Scalars['Int']['output']>;
  testSources?: Maybe<Array<Test_Source>>;
  testSourcesCount?: Maybe<Scalars['Int']['output']>;
  testTextUnits?: Maybe<Array<Test_TextUnit>>;
  testTextUnitsCount?: Maybe<Scalars['Int']['output']>;
  test_Collection?: Maybe<Test_Collection>;
  test_Document?: Maybe<Test_Document>;
  test_Media?: Maybe<Test_Media>;
  test_Source?: Maybe<Test_Source>;
  test_TextUnit?: Maybe<Test_TextUnit>;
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


export type QueryTestCollectionsArgs = {
  cursor?: InputMaybe<Test_CollectionWhereUniqueInput>;
  orderBy?: Array<Test_CollectionOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_CollectionWhereInput;
};


export type QueryTestCollectionsCountArgs = {
  where?: Test_CollectionWhereInput;
};


export type QueryTestDocumentsArgs = {
  cursor?: InputMaybe<Test_DocumentWhereUniqueInput>;
  orderBy?: Array<Test_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_DocumentWhereInput;
};


export type QueryTestDocumentsCountArgs = {
  where?: Test_DocumentWhereInput;
};


export type QueryTestMediasArgs = {
  cursor?: InputMaybe<Test_MediaWhereUniqueInput>;
  orderBy?: Array<Test_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_MediaWhereInput;
};


export type QueryTestMediasCountArgs = {
  where?: Test_MediaWhereInput;
};


export type QueryTestSourcesArgs = {
  cursor?: InputMaybe<Test_SourceWhereUniqueInput>;
  orderBy?: Array<Test_SourceOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_SourceWhereInput;
};


export type QueryTestSourcesCountArgs = {
  where?: Test_SourceWhereInput;
};


export type QueryTestTextUnitsArgs = {
  cursor?: InputMaybe<Test_TextUnitWhereUniqueInput>;
  orderBy?: Array<Test_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_TextUnitWhereInput;
};


export type QueryTestTextUnitsCountArgs = {
  where?: Test_TextUnitWhereInput;
};


export type QueryTest_CollectionArgs = {
  where: Test_CollectionWhereUniqueInput;
};


export type QueryTest_DocumentArgs = {
  where: Test_DocumentWhereUniqueInput;
};


export type QueryTest_MediaArgs = {
  where: Test_MediaWhereUniqueInput;
};


export type QueryTest_SourceArgs = {
  where: Test_SourceWhereUniqueInput;
};


export type QueryTest_TextUnitArgs = {
  where: Test_TextUnitWhereUniqueInput;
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

export type Subscription = {
  __typename?: 'Subscription';
  time?: Maybe<Time>;
};

export type Time = {
  __typename?: 'Time';
  iso: Scalars['String']['output'];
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

export type Test_Collection = {
  __typename?: 'test_Collection';
  audience?: Maybe<Scalars['String']['output']>;
  documents?: Maybe<Array<Test_Document>>;
  documentsCount?: Maybe<Scalars['Int']['output']>;
  genre?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  id_nr?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  language?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Test_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  projekt_tags?: Maybe<Scalars['JSON']['output']>;
};


export type Test_CollectionDocumentsArgs = {
  cursor?: InputMaybe<Test_DocumentWhereUniqueInput>;
  orderBy?: Array<Test_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_DocumentWhereInput;
};


export type Test_CollectionDocumentsCountArgs = {
  where?: Test_DocumentWhereInput;
};


export type Test_CollectionMediasArgs = {
  cursor?: InputMaybe<Test_MediaWhereUniqueInput>;
  orderBy?: Array<Test_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_MediaWhereInput;
};


export type Test_CollectionMediasCountArgs = {
  where?: Test_MediaWhereInput;
};

export type Test_CollectionCreateInput = {
  audience?: InputMaybe<Scalars['String']['input']>;
  documents?: InputMaybe<Test_DocumentRelateToManyForCreateInput>;
  genre?: InputMaybe<Scalars['String']['input']>;
  id_nr?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Test_MediaRelateToManyForCreateInput>;
  projekt_tags?: InputMaybe<Scalars['JSON']['input']>;
};

export type Test_CollectionManyRelationFilter = {
  every?: InputMaybe<Test_CollectionWhereInput>;
  none?: InputMaybe<Test_CollectionWhereInput>;
  some?: InputMaybe<Test_CollectionWhereInput>;
};

export type Test_CollectionOrderByInput = {
  audience?: InputMaybe<OrderDirection>;
  genre?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  id_nr?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  language?: InputMaybe<OrderDirection>;
};

export type Test_CollectionRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Test_CollectionWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_CollectionCreateInput>>;
};

export type Test_CollectionRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Test_CollectionWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_CollectionCreateInput>>;
  disconnect?: InputMaybe<Array<Test_CollectionWhereUniqueInput>>;
  set?: InputMaybe<Array<Test_CollectionWhereUniqueInput>>;
};

export type Test_CollectionRelateToOneForCreateInput = {
  connect?: InputMaybe<Test_CollectionWhereUniqueInput>;
  create?: InputMaybe<Test_CollectionCreateInput>;
};

export type Test_CollectionRelateToOneForUpdateInput = {
  connect?: InputMaybe<Test_CollectionWhereUniqueInput>;
  create?: InputMaybe<Test_CollectionCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Test_CollectionUpdateArgs = {
  data: Test_CollectionUpdateInput;
  where: Test_CollectionWhereUniqueInput;
};

export type Test_CollectionUpdateInput = {
  audience?: InputMaybe<Scalars['String']['input']>;
  documents?: InputMaybe<Test_DocumentRelateToManyForUpdateInput>;
  genre?: InputMaybe<Scalars['String']['input']>;
  id_nr?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Test_MediaRelateToManyForUpdateInput>;
  projekt_tags?: InputMaybe<Scalars['JSON']['input']>;
};

export type Test_CollectionWhereInput = {
  AND?: InputMaybe<Array<Test_CollectionWhereInput>>;
  NOT?: InputMaybe<Array<Test_CollectionWhereInput>>;
  OR?: InputMaybe<Array<Test_CollectionWhereInput>>;
  audience?: InputMaybe<StringNullableFilter>;
  documents?: InputMaybe<Test_DocumentManyRelationFilter>;
  genre?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<IdFilter>;
  id_nr?: InputMaybe<StringNullableFilter>;
  label?: InputMaybe<StringFilter>;
  language?: InputMaybe<StringNullableFilter>;
  medias?: InputMaybe<Test_MediaManyRelationFilter>;
};

export type Test_CollectionWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Test_Document = {
  __typename?: 'test_Document';
  collection?: Maybe<Test_Collection>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Test_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  project_start?: Maybe<Scalars['String']['output']>;
  textUnits?: Maybe<Array<Test_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
};


export type Test_DocumentMediasArgs = {
  cursor?: InputMaybe<Test_MediaWhereUniqueInput>;
  orderBy?: Array<Test_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_MediaWhereInput;
};


export type Test_DocumentMediasCountArgs = {
  where?: Test_MediaWhereInput;
};


export type Test_DocumentTextUnitsArgs = {
  cursor?: InputMaybe<Test_TextUnitWhereUniqueInput>;
  orderBy?: Array<Test_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_TextUnitWhereInput;
};


export type Test_DocumentTextUnitsCountArgs = {
  where?: Test_TextUnitWhereInput;
};

export type Test_DocumentCreateInput = {
  collection?: InputMaybe<Test_CollectionRelateToOneForCreateInput>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Test_MediaRelateToManyForCreateInput>;
  project_start?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<Test_TextUnitRelateToManyForCreateInput>;
};

export type Test_DocumentManyRelationFilter = {
  every?: InputMaybe<Test_DocumentWhereInput>;
  none?: InputMaybe<Test_DocumentWhereInput>;
  some?: InputMaybe<Test_DocumentWhereInput>;
};

export type Test_DocumentOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  project_start?: InputMaybe<OrderDirection>;
};

export type Test_DocumentRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Test_DocumentWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_DocumentCreateInput>>;
};

export type Test_DocumentRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Test_DocumentWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_DocumentCreateInput>>;
  disconnect?: InputMaybe<Array<Test_DocumentWhereUniqueInput>>;
  set?: InputMaybe<Array<Test_DocumentWhereUniqueInput>>;
};

export type Test_DocumentRelateToOneForCreateInput = {
  connect?: InputMaybe<Test_DocumentWhereUniqueInput>;
  create?: InputMaybe<Test_DocumentCreateInput>;
};

export type Test_DocumentRelateToOneForUpdateInput = {
  connect?: InputMaybe<Test_DocumentWhereUniqueInput>;
  create?: InputMaybe<Test_DocumentCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Test_DocumentUpdateArgs = {
  data: Test_DocumentUpdateInput;
  where: Test_DocumentWhereUniqueInput;
};

export type Test_DocumentUpdateInput = {
  collection?: InputMaybe<Test_CollectionRelateToOneForUpdateInput>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Test_MediaRelateToManyForUpdateInput>;
  project_start?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<Test_TextUnitRelateToManyForUpdateInput>;
};

export type Test_DocumentWhereInput = {
  AND?: InputMaybe<Array<Test_DocumentWhereInput>>;
  NOT?: InputMaybe<Array<Test_DocumentWhereInput>>;
  OR?: InputMaybe<Array<Test_DocumentWhereInput>>;
  collection?: InputMaybe<Test_CollectionWhereInput>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringFilter>;
  medias?: InputMaybe<Test_MediaManyRelationFilter>;
  project_start?: InputMaybe<StringNullableFilter>;
  textUnits?: InputMaybe<Test_TextUnitManyRelationFilter>;
};

export type Test_DocumentWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Test_Media = {
  __typename?: 'test_Media';
  alt?: Maybe<Scalars['String']['output']>;
  audience?: Maybe<Scalars['String']['output']>;
  collections?: Maybe<Array<Test_Collection>>;
  collectionsCount?: Maybe<Scalars['Int']['output']>;
  documents?: Maybe<Array<Test_Document>>;
  documentsCount?: Maybe<Scalars['Int']['output']>;
  filepath?: Maybe<Scalars['String']['output']>;
  genre?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  id_nr?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  language?: Maybe<Scalars['String']['output']>;
  projekt_tags?: Maybe<Scalars['JSON']['output']>;
  sources?: Maybe<Array<Test_Source>>;
  sourcesCount?: Maybe<Scalars['Int']['output']>;
  textUnits?: Maybe<Array<Test_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};


export type Test_MediaCollectionsArgs = {
  cursor?: InputMaybe<Test_CollectionWhereUniqueInput>;
  orderBy?: Array<Test_CollectionOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_CollectionWhereInput;
};


export type Test_MediaCollectionsCountArgs = {
  where?: Test_CollectionWhereInput;
};


export type Test_MediaDocumentsArgs = {
  cursor?: InputMaybe<Test_DocumentWhereUniqueInput>;
  orderBy?: Array<Test_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_DocumentWhereInput;
};


export type Test_MediaDocumentsCountArgs = {
  where?: Test_DocumentWhereInput;
};


export type Test_MediaSourcesArgs = {
  cursor?: InputMaybe<Test_SourceWhereUniqueInput>;
  orderBy?: Array<Test_SourceOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_SourceWhereInput;
};


export type Test_MediaSourcesCountArgs = {
  where?: Test_SourceWhereInput;
};


export type Test_MediaTextUnitsArgs = {
  cursor?: InputMaybe<Test_TextUnitWhereUniqueInput>;
  orderBy?: Array<Test_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_TextUnitWhereInput;
};


export type Test_MediaTextUnitsCountArgs = {
  where?: Test_TextUnitWhereInput;
};

export type Test_MediaCreateInput = {
  alt?: InputMaybe<Scalars['String']['input']>;
  audience?: InputMaybe<Scalars['String']['input']>;
  collections?: InputMaybe<Test_CollectionRelateToManyForCreateInput>;
  documents?: InputMaybe<Test_DocumentRelateToManyForCreateInput>;
  filepath?: InputMaybe<Scalars['String']['input']>;
  genre?: InputMaybe<Scalars['String']['input']>;
  id_nr?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  projekt_tags?: InputMaybe<Scalars['JSON']['input']>;
  sources?: InputMaybe<Test_SourceRelateToManyForCreateInput>;
  textUnits?: InputMaybe<Test_TextUnitRelateToManyForCreateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Test_MediaManyRelationFilter = {
  every?: InputMaybe<Test_MediaWhereInput>;
  none?: InputMaybe<Test_MediaWhereInput>;
  some?: InputMaybe<Test_MediaWhereInput>;
};

export type Test_MediaOrderByInput = {
  alt?: InputMaybe<OrderDirection>;
  audience?: InputMaybe<OrderDirection>;
  filepath?: InputMaybe<OrderDirection>;
  genre?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  id_nr?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  language?: InputMaybe<OrderDirection>;
  type?: InputMaybe<OrderDirection>;
};

export type Test_MediaRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Test_MediaWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_MediaCreateInput>>;
};

export type Test_MediaRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Test_MediaWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_MediaCreateInput>>;
  disconnect?: InputMaybe<Array<Test_MediaWhereUniqueInput>>;
  set?: InputMaybe<Array<Test_MediaWhereUniqueInput>>;
};

export type Test_MediaUpdateArgs = {
  data: Test_MediaUpdateInput;
  where: Test_MediaWhereUniqueInput;
};

export type Test_MediaUpdateInput = {
  alt?: InputMaybe<Scalars['String']['input']>;
  audience?: InputMaybe<Scalars['String']['input']>;
  collections?: InputMaybe<Test_CollectionRelateToManyForUpdateInput>;
  documents?: InputMaybe<Test_DocumentRelateToManyForUpdateInput>;
  filepath?: InputMaybe<Scalars['String']['input']>;
  genre?: InputMaybe<Scalars['String']['input']>;
  id_nr?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  projekt_tags?: InputMaybe<Scalars['JSON']['input']>;
  sources?: InputMaybe<Test_SourceRelateToManyForUpdateInput>;
  textUnits?: InputMaybe<Test_TextUnitRelateToManyForUpdateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Test_MediaWhereInput = {
  AND?: InputMaybe<Array<Test_MediaWhereInput>>;
  NOT?: InputMaybe<Array<Test_MediaWhereInput>>;
  OR?: InputMaybe<Array<Test_MediaWhereInput>>;
  alt?: InputMaybe<StringFilter>;
  audience?: InputMaybe<StringNullableFilter>;
  collections?: InputMaybe<Test_CollectionManyRelationFilter>;
  documents?: InputMaybe<Test_DocumentManyRelationFilter>;
  filepath?: InputMaybe<StringFilter>;
  genre?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<IdFilter>;
  id_nr?: InputMaybe<StringNullableFilter>;
  label?: InputMaybe<StringFilter>;
  language?: InputMaybe<StringNullableFilter>;
  sources?: InputMaybe<Test_SourceManyRelationFilter>;
  textUnits?: InputMaybe<Test_TextUnitManyRelationFilter>;
  type?: InputMaybe<StringNullableFilter>;
};

export type Test_MediaWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Test_Source = {
  __typename?: 'test_Source';
  age?: Maybe<Scalars['Int']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  date_of_birth?: Maybe<Scalars['String']['output']>;
  gender?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Test_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  textUnits?: Maybe<Array<Test_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};


export type Test_SourceMediasArgs = {
  cursor?: InputMaybe<Test_MediaWhereUniqueInput>;
  orderBy?: Array<Test_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_MediaWhereInput;
};


export type Test_SourceMediasCountArgs = {
  where?: Test_MediaWhereInput;
};


export type Test_SourceTextUnitsArgs = {
  cursor?: InputMaybe<Test_TextUnitWhereUniqueInput>;
  orderBy?: Array<Test_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_TextUnitWhereInput;
};


export type Test_SourceTextUnitsCountArgs = {
  where?: Test_TextUnitWhereInput;
};

export type Test_SourceCreateInput = {
  age?: InputMaybe<Scalars['Int']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  date_of_birth?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Test_MediaRelateToManyForCreateInput>;
  textUnits?: InputMaybe<Test_TextUnitRelateToManyForCreateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Test_SourceManyRelationFilter = {
  every?: InputMaybe<Test_SourceWhereInput>;
  none?: InputMaybe<Test_SourceWhereInput>;
  some?: InputMaybe<Test_SourceWhereInput>;
};

export type Test_SourceOrderByInput = {
  age?: InputMaybe<OrderDirection>;
  city?: InputMaybe<OrderDirection>;
  country?: InputMaybe<OrderDirection>;
  date_of_birth?: InputMaybe<OrderDirection>;
  gender?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  type?: InputMaybe<OrderDirection>;
};

export type Test_SourceRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Test_SourceWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_SourceCreateInput>>;
};

export type Test_SourceRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Test_SourceWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_SourceCreateInput>>;
  disconnect?: InputMaybe<Array<Test_SourceWhereUniqueInput>>;
  set?: InputMaybe<Array<Test_SourceWhereUniqueInput>>;
};

export type Test_SourceRelateToOneForCreateInput = {
  connect?: InputMaybe<Test_SourceWhereUniqueInput>;
  create?: InputMaybe<Test_SourceCreateInput>;
};

export type Test_SourceRelateToOneForUpdateInput = {
  connect?: InputMaybe<Test_SourceWhereUniqueInput>;
  create?: InputMaybe<Test_SourceCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Test_SourceUpdateArgs = {
  data: Test_SourceUpdateInput;
  where: Test_SourceWhereUniqueInput;
};

export type Test_SourceUpdateInput = {
  age?: InputMaybe<Scalars['Int']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  date_of_birth?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Test_MediaRelateToManyForUpdateInput>;
  textUnits?: InputMaybe<Test_TextUnitRelateToManyForUpdateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Test_SourceWhereInput = {
  AND?: InputMaybe<Array<Test_SourceWhereInput>>;
  NOT?: InputMaybe<Array<Test_SourceWhereInput>>;
  OR?: InputMaybe<Array<Test_SourceWhereInput>>;
  age?: InputMaybe<IntNullableFilter>;
  city?: InputMaybe<StringNullableFilter>;
  country?: InputMaybe<StringNullableFilter>;
  date_of_birth?: InputMaybe<StringNullableFilter>;
  gender?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringFilter>;
  medias?: InputMaybe<Test_MediaManyRelationFilter>;
  textUnits?: InputMaybe<Test_TextUnitManyRelationFilter>;
  type?: InputMaybe<StringNullableFilter>;
};

export type Test_SourceWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Test_TextUnit = {
  __typename?: 'test_TextUnit';
  cluster?: Maybe<Scalars['String']['output']>;
  clusterProbability?: Maybe<Scalars['Float']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  document?: Maybe<Test_Document>;
  embedding?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  indexInDocument?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Test_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  parent?: Maybe<Test_TextUnit>;
  source?: Maybe<Test_Source>;
  tags?: Maybe<Scalars['JSON']['output']>;
  vector?: Maybe<Scalars['JSON']['output']>;
};


export type Test_TextUnitMediasArgs = {
  cursor?: InputMaybe<Test_MediaWhereUniqueInput>;
  orderBy?: Array<Test_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_MediaWhereInput;
};


export type Test_TextUnitMediasCountArgs = {
  where?: Test_MediaWhereInput;
};

export type Test_TextUnitCreateInput = {
  cluster?: InputMaybe<Scalars['String']['input']>;
  clusterProbability?: InputMaybe<Scalars['Float']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Test_DocumentRelateToOneForCreateInput>;
  embedding?: InputMaybe<Scalars['JSON']['input']>;
  indexInDocument?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Test_MediaRelateToManyForCreateInput>;
  parent?: InputMaybe<Test_TextUnitRelateToOneForCreateInput>;
  source?: InputMaybe<Test_SourceRelateToOneForCreateInput>;
  tags?: InputMaybe<Scalars['JSON']['input']>;
  vector?: InputMaybe<Scalars['JSON']['input']>;
};

export type Test_TextUnitManyRelationFilter = {
  every?: InputMaybe<Test_TextUnitWhereInput>;
  none?: InputMaybe<Test_TextUnitWhereInput>;
  some?: InputMaybe<Test_TextUnitWhereInput>;
};

export type Test_TextUnitOrderByInput = {
  cluster?: InputMaybe<OrderDirection>;
  clusterProbability?: InputMaybe<OrderDirection>;
  content?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  indexInDocument?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
};

export type Test_TextUnitRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Test_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_TextUnitCreateInput>>;
};

export type Test_TextUnitRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Test_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_TextUnitCreateInput>>;
  disconnect?: InputMaybe<Array<Test_TextUnitWhereUniqueInput>>;
  set?: InputMaybe<Array<Test_TextUnitWhereUniqueInput>>;
};

export type Test_TextUnitRelateToOneForCreateInput = {
  connect?: InputMaybe<Test_TextUnitWhereUniqueInput>;
  create?: InputMaybe<Test_TextUnitCreateInput>;
};

export type Test_TextUnitRelateToOneForUpdateInput = {
  connect?: InputMaybe<Test_TextUnitWhereUniqueInput>;
  create?: InputMaybe<Test_TextUnitCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Test_TextUnitUpdateArgs = {
  data: Test_TextUnitUpdateInput;
  where: Test_TextUnitWhereUniqueInput;
};

export type Test_TextUnitUpdateInput = {
  cluster?: InputMaybe<Scalars['String']['input']>;
  clusterProbability?: InputMaybe<Scalars['Float']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Test_DocumentRelateToOneForUpdateInput>;
  embedding?: InputMaybe<Scalars['JSON']['input']>;
  indexInDocument?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Test_MediaRelateToManyForUpdateInput>;
  parent?: InputMaybe<Test_TextUnitRelateToOneForUpdateInput>;
  source?: InputMaybe<Test_SourceRelateToOneForUpdateInput>;
  tags?: InputMaybe<Scalars['JSON']['input']>;
  vector?: InputMaybe<Scalars['JSON']['input']>;
};

export type Test_TextUnitWhereInput = {
  AND?: InputMaybe<Array<Test_TextUnitWhereInput>>;
  NOT?: InputMaybe<Array<Test_TextUnitWhereInput>>;
  OR?: InputMaybe<Array<Test_TextUnitWhereInput>>;
  cluster?: InputMaybe<StringFilter>;
  clusterProbability?: InputMaybe<FloatNullableFilter>;
  content?: InputMaybe<StringFilter>;
  document?: InputMaybe<Test_DocumentWhereInput>;
  id?: InputMaybe<IdFilter>;
  indexInDocument?: InputMaybe<StringFilter>;
  label?: InputMaybe<StringFilter>;
  medias?: InputMaybe<Test_MediaManyRelationFilter>;
  parent?: InputMaybe<Test_TextUnitWhereInput>;
  source?: InputMaybe<Test_SourceWhereInput>;
};

export type Test_TextUnitWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type DataSetsInDataTasksQueryVariables = Exact<{ [key: string]: never; }>;


export type DataSetsInDataTasksQuery = { __typename?: 'Query', dataSets?: Array<{ __typename?: 'DataSet', id: string, name?: string | null, slug?: string | null, taskReset?: string | null, taskCheckFormat?: string | null, taskDataImport?: string | null, taskEmbeddings?: string | null, taskReductionClustering?: string | null, taskIndexation?: string | null, taskLogs?: any | null, originalData?: { __typename?: 'FileFieldOutput', filename: string, filesize: number, url: string } | null }> | null };

export type DataSetImportLogQueryVariables = Exact<{
  where: DataSetWhereUniqueInput;
}>;


export type DataSetImportLogQuery = { __typename?: 'Query', dataSet?: { __typename?: 'DataSet', extraFieldsSchema?: any | null, taskReset?: string | null, taskCheckFormat?: string | null, taskDataImport?: string | null, taskEmbeddings?: string | null, taskReductionClustering?: string | null, taskIndexation?: string | null, taskLogs?: any | null } | null };


export const DataSetsInDataTasksDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DataSetsInDataTasks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dataSets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"taskReset"}},{"kind":"Field","name":{"kind":"Name","value":"taskCheckFormat"}},{"kind":"Field","name":{"kind":"Name","value":"taskDataImport"}},{"kind":"Field","name":{"kind":"Name","value":"taskEmbeddings"}},{"kind":"Field","name":{"kind":"Name","value":"taskReductionClustering"}},{"kind":"Field","name":{"kind":"Name","value":"taskIndexation"}},{"kind":"Field","name":{"kind":"Name","value":"taskLogs"}},{"kind":"Field","name":{"kind":"Name","value":"originalData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"filesize"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]} as unknown as DocumentNode<DataSetsInDataTasksQuery, DataSetsInDataTasksQueryVariables>;
export const DataSetImportLogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DataSetImportLog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"where"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DataSetWhereUniqueInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dataSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"Variable","name":{"kind":"Name","value":"where"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"extraFieldsSchema"}},{"kind":"Field","name":{"kind":"Name","value":"taskReset"}},{"kind":"Field","name":{"kind":"Name","value":"taskCheckFormat"}},{"kind":"Field","name":{"kind":"Name","value":"taskDataImport"}},{"kind":"Field","name":{"kind":"Name","value":"taskEmbeddings"}},{"kind":"Field","name":{"kind":"Name","value":"taskReductionClustering"}},{"kind":"Field","name":{"kind":"Name","value":"taskIndexation"}},{"kind":"Field","name":{"kind":"Name","value":"taskLogs"}}]}}]}}]} as unknown as DocumentNode<DataSetImportLogQuery, DataSetImportLogQueryVariables>;