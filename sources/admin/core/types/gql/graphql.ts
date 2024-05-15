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

export type CreateInitialUserInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
};

export type DataSet = {
  __typename?: 'DataSet';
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
  importLog?: Maybe<Scalars['JSON']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  originalData?: Maybe<FileFieldOutput>;
  slug?: Maybe<Scalars['String']['output']>;
  status?: Maybe<Scalars['Int']['output']>;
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
  embeddingsModel?: InputMaybe<Scalars['String']['input']>;
  embeddingsUmapMetric?: InputMaybe<Scalars['String']['input']>;
  embeddingsUmapMinDist?: InputMaybe<Scalars['Float']['input']>;
  embeddingsUmapNNeighboors?: InputMaybe<Scalars['Int']['input']>;
  extraFieldsSchema?: InputMaybe<Scalars['JSON']['input']>;
  hdbscanClusterSelectionEpsilon?: InputMaybe<Scalars['Float']['input']>;
  hdbscanClusterSelectionMethod?: InputMaybe<Scalars['String']['input']>;
  hdbscanMinClusterSize?: InputMaybe<Scalars['Int']['input']>;
  hdbscanMinSamples?: InputMaybe<Scalars['Int']['input']>;
  importLog?: InputMaybe<Scalars['JSON']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  originalData?: InputMaybe<FileFieldInput>;
  slug?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['Int']['input']>;
  users?: InputMaybe<UserRelateToManyForCreateInput>;
};

export type DataSetManyRelationFilter = {
  every?: InputMaybe<DataSetWhereInput>;
  none?: InputMaybe<DataSetWhereInput>;
  some?: InputMaybe<DataSetWhereInput>;
};

export type DataSetOrderByInput = {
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
  status?: InputMaybe<OrderDirection>;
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
  embeddingsModel?: InputMaybe<Scalars['String']['input']>;
  embeddingsUmapMetric?: InputMaybe<Scalars['String']['input']>;
  embeddingsUmapMinDist?: InputMaybe<Scalars['Float']['input']>;
  embeddingsUmapNNeighboors?: InputMaybe<Scalars['Int']['input']>;
  extraFieldsSchema?: InputMaybe<Scalars['JSON']['input']>;
  hdbscanClusterSelectionEpsilon?: InputMaybe<Scalars['Float']['input']>;
  hdbscanClusterSelectionMethod?: InputMaybe<Scalars['String']['input']>;
  hdbscanMinClusterSize?: InputMaybe<Scalars['Int']['input']>;
  hdbscanMinSamples?: InputMaybe<Scalars['Int']['input']>;
  importLog?: InputMaybe<Scalars['JSON']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  originalData?: InputMaybe<FileFieldInput>;
  slug?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<Scalars['Int']['input']>;
  users?: InputMaybe<UserRelateToManyForUpdateInput>;
};

export type DataSetWhereInput = {
  AND?: InputMaybe<Array<DataSetWhereInput>>;
  NOT?: InputMaybe<Array<DataSetWhereInput>>;
  OR?: InputMaybe<Array<DataSetWhereInput>>;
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
  status?: InputMaybe<IntNullableFilter>;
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
  createDataSet?: Maybe<DataSet>;
  createDataSets?: Maybe<Array<Maybe<DataSet>>>;
  createInitialUser: UserAuthenticationWithPasswordSuccess;
  createUser?: Maybe<User>;
  createUsers?: Maybe<Array<Maybe<User>>>;
  createWillagencyCollections?: Maybe<Array<Maybe<Willagency_Collection>>>;
  createWillagencyDocuments?: Maybe<Array<Maybe<Willagency_Document>>>;
  createWillagencyMedias?: Maybe<Array<Maybe<Willagency_Media>>>;
  createWillagencySources?: Maybe<Array<Maybe<Willagency_Source>>>;
  createWillagencyTextUnits?: Maybe<Array<Maybe<Willagency_TextUnit>>>;
  createwillagency_Collection?: Maybe<Willagency_Collection>;
  createwillagency_Document?: Maybe<Willagency_Document>;
  createwillagency_Media?: Maybe<Willagency_Media>;
  createwillagency_Source?: Maybe<Willagency_Source>;
  createwillagency_TextUnit?: Maybe<Willagency_TextUnit>;
  deleteDataSet?: Maybe<DataSet>;
  deleteDataSets?: Maybe<Array<Maybe<DataSet>>>;
  deleteUser?: Maybe<User>;
  deleteUsers?: Maybe<Array<Maybe<User>>>;
  deleteWillagencyCollections?: Maybe<Array<Maybe<Willagency_Collection>>>;
  deleteWillagencyDocuments?: Maybe<Array<Maybe<Willagency_Document>>>;
  deleteWillagencyMedias?: Maybe<Array<Maybe<Willagency_Media>>>;
  deleteWillagencySources?: Maybe<Array<Maybe<Willagency_Source>>>;
  deleteWillagencyTextUnits?: Maybe<Array<Maybe<Willagency_TextUnit>>>;
  deletewillagency_Collection?: Maybe<Willagency_Collection>;
  deletewillagency_Document?: Maybe<Willagency_Document>;
  deletewillagency_Media?: Maybe<Willagency_Media>;
  deletewillagency_Source?: Maybe<Willagency_Source>;
  deletewillagency_TextUnit?: Maybe<Willagency_TextUnit>;
  endSession: Scalars['Boolean']['output'];
  updateDataSet?: Maybe<DataSet>;
  updateDataSets?: Maybe<Array<Maybe<DataSet>>>;
  updateUser?: Maybe<User>;
  updateUsers?: Maybe<Array<Maybe<User>>>;
  updateWillagencyCollections?: Maybe<Array<Maybe<Willagency_Collection>>>;
  updateWillagencyDocuments?: Maybe<Array<Maybe<Willagency_Document>>>;
  updateWillagencyMedias?: Maybe<Array<Maybe<Willagency_Media>>>;
  updateWillagencySources?: Maybe<Array<Maybe<Willagency_Source>>>;
  updateWillagencyTextUnits?: Maybe<Array<Maybe<Willagency_TextUnit>>>;
  updatewillagency_Collection?: Maybe<Willagency_Collection>;
  updatewillagency_Document?: Maybe<Willagency_Document>;
  updatewillagency_Media?: Maybe<Willagency_Media>;
  updatewillagency_Source?: Maybe<Willagency_Source>;
  updatewillagency_TextUnit?: Maybe<Willagency_TextUnit>;
};


export type MutationAuthenticateUserWithPasswordArgs = {
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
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


export type MutationCreateWillagencyCollectionsArgs = {
  data: Array<Willagency_CollectionCreateInput>;
};


export type MutationCreateWillagencyDocumentsArgs = {
  data: Array<Willagency_DocumentCreateInput>;
};


export type MutationCreateWillagencyMediasArgs = {
  data: Array<Willagency_MediaCreateInput>;
};


export type MutationCreateWillagencySourcesArgs = {
  data: Array<Willagency_SourceCreateInput>;
};


export type MutationCreateWillagencyTextUnitsArgs = {
  data: Array<Willagency_TextUnitCreateInput>;
};


export type MutationCreatewillagency_CollectionArgs = {
  data: Willagency_CollectionCreateInput;
};


export type MutationCreatewillagency_DocumentArgs = {
  data: Willagency_DocumentCreateInput;
};


export type MutationCreatewillagency_MediaArgs = {
  data: Willagency_MediaCreateInput;
};


export type MutationCreatewillagency_SourceArgs = {
  data: Willagency_SourceCreateInput;
};


export type MutationCreatewillagency_TextUnitArgs = {
  data: Willagency_TextUnitCreateInput;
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


export type MutationDeleteWillagencyCollectionsArgs = {
  where: Array<Willagency_CollectionWhereUniqueInput>;
};


export type MutationDeleteWillagencyDocumentsArgs = {
  where: Array<Willagency_DocumentWhereUniqueInput>;
};


export type MutationDeleteWillagencyMediasArgs = {
  where: Array<Willagency_MediaWhereUniqueInput>;
};


export type MutationDeleteWillagencySourcesArgs = {
  where: Array<Willagency_SourceWhereUniqueInput>;
};


export type MutationDeleteWillagencyTextUnitsArgs = {
  where: Array<Willagency_TextUnitWhereUniqueInput>;
};


export type MutationDeletewillagency_CollectionArgs = {
  where: Willagency_CollectionWhereUniqueInput;
};


export type MutationDeletewillagency_DocumentArgs = {
  where: Willagency_DocumentWhereUniqueInput;
};


export type MutationDeletewillagency_MediaArgs = {
  where: Willagency_MediaWhereUniqueInput;
};


export type MutationDeletewillagency_SourceArgs = {
  where: Willagency_SourceWhereUniqueInput;
};


export type MutationDeletewillagency_TextUnitArgs = {
  where: Willagency_TextUnitWhereUniqueInput;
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


export type MutationUpdateWillagencyCollectionsArgs = {
  data: Array<Willagency_CollectionUpdateArgs>;
};


export type MutationUpdateWillagencyDocumentsArgs = {
  data: Array<Willagency_DocumentUpdateArgs>;
};


export type MutationUpdateWillagencyMediasArgs = {
  data: Array<Willagency_MediaUpdateArgs>;
};


export type MutationUpdateWillagencySourcesArgs = {
  data: Array<Willagency_SourceUpdateArgs>;
};


export type MutationUpdateWillagencyTextUnitsArgs = {
  data: Array<Willagency_TextUnitUpdateArgs>;
};


export type MutationUpdatewillagency_CollectionArgs = {
  data: Willagency_CollectionUpdateInput;
  where: Willagency_CollectionWhereUniqueInput;
};


export type MutationUpdatewillagency_DocumentArgs = {
  data: Willagency_DocumentUpdateInput;
  where: Willagency_DocumentWhereUniqueInput;
};


export type MutationUpdatewillagency_MediaArgs = {
  data: Willagency_MediaUpdateInput;
  where: Willagency_MediaWhereUniqueInput;
};


export type MutationUpdatewillagency_SourceArgs = {
  data: Willagency_SourceUpdateInput;
  where: Willagency_SourceWhereUniqueInput;
};


export type MutationUpdatewillagency_TextUnitArgs = {
  data: Willagency_TextUnitUpdateInput;
  where: Willagency_TextUnitWhereUniqueInput;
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
  dataSet?: Maybe<DataSet>;
  dataSets?: Maybe<Array<DataSet>>;
  dataSetsCount?: Maybe<Scalars['Int']['output']>;
  keystone: KeystoneMeta;
  user?: Maybe<User>;
  users?: Maybe<Array<User>>;
  usersCount?: Maybe<Scalars['Int']['output']>;
  willagencyCollections?: Maybe<Array<Willagency_Collection>>;
  willagencyCollectionsCount?: Maybe<Scalars['Int']['output']>;
  willagencyDocuments?: Maybe<Array<Willagency_Document>>;
  willagencyDocumentsCount?: Maybe<Scalars['Int']['output']>;
  willagencyMedias?: Maybe<Array<Willagency_Media>>;
  willagencyMediasCount?: Maybe<Scalars['Int']['output']>;
  willagencySources?: Maybe<Array<Willagency_Source>>;
  willagencySourcesCount?: Maybe<Scalars['Int']['output']>;
  willagencyTextUnits?: Maybe<Array<Willagency_TextUnit>>;
  willagencyTextUnitsCount?: Maybe<Scalars['Int']['output']>;
  willagency_Collection?: Maybe<Willagency_Collection>;
  willagency_Document?: Maybe<Willagency_Document>;
  willagency_Media?: Maybe<Willagency_Media>;
  willagency_Source?: Maybe<Willagency_Source>;
  willagency_TextUnit?: Maybe<Willagency_TextUnit>;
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


export type QueryWillagencyCollectionsArgs = {
  cursor?: InputMaybe<Willagency_CollectionWhereUniqueInput>;
  orderBy?: Array<Willagency_CollectionOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_CollectionWhereInput;
};


export type QueryWillagencyCollectionsCountArgs = {
  where?: Willagency_CollectionWhereInput;
};


export type QueryWillagencyDocumentsArgs = {
  cursor?: InputMaybe<Willagency_DocumentWhereUniqueInput>;
  orderBy?: Array<Willagency_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_DocumentWhereInput;
};


export type QueryWillagencyDocumentsCountArgs = {
  where?: Willagency_DocumentWhereInput;
};


export type QueryWillagencyMediasArgs = {
  cursor?: InputMaybe<Willagency_MediaWhereUniqueInput>;
  orderBy?: Array<Willagency_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_MediaWhereInput;
};


export type QueryWillagencyMediasCountArgs = {
  where?: Willagency_MediaWhereInput;
};


export type QueryWillagencySourcesArgs = {
  cursor?: InputMaybe<Willagency_SourceWhereUniqueInput>;
  orderBy?: Array<Willagency_SourceOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_SourceWhereInput;
};


export type QueryWillagencySourcesCountArgs = {
  where?: Willagency_SourceWhereInput;
};


export type QueryWillagencyTextUnitsArgs = {
  cursor?: InputMaybe<Willagency_TextUnitWhereUniqueInput>;
  orderBy?: Array<Willagency_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_TextUnitWhereInput;
};


export type QueryWillagencyTextUnitsCountArgs = {
  where?: Willagency_TextUnitWhereInput;
};


export type QueryWillagency_CollectionArgs = {
  where: Willagency_CollectionWhereUniqueInput;
};


export type QueryWillagency_DocumentArgs = {
  where: Willagency_DocumentWhereUniqueInput;
};


export type QueryWillagency_MediaArgs = {
  where: Willagency_MediaWhereUniqueInput;
};


export type QueryWillagency_SourceArgs = {
  where: Willagency_SourceWhereUniqueInput;
};


export type QueryWillagency_TextUnitArgs = {
  where: Willagency_TextUnitWhereUniqueInput;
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

export type Willagency_Collection = {
  __typename?: 'willagency_Collection';
  audience?: Maybe<Scalars['String']['output']>;
  documents?: Maybe<Array<Willagency_Document>>;
  documentsCount?: Maybe<Scalars['Int']['output']>;
  genre?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  id_nr?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  language?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Willagency_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  projekt_tags?: Maybe<Scalars['JSON']['output']>;
};


export type Willagency_CollectionDocumentsArgs = {
  cursor?: InputMaybe<Willagency_DocumentWhereUniqueInput>;
  orderBy?: Array<Willagency_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_DocumentWhereInput;
};


export type Willagency_CollectionDocumentsCountArgs = {
  where?: Willagency_DocumentWhereInput;
};


export type Willagency_CollectionMediasArgs = {
  cursor?: InputMaybe<Willagency_MediaWhereUniqueInput>;
  orderBy?: Array<Willagency_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_MediaWhereInput;
};


export type Willagency_CollectionMediasCountArgs = {
  where?: Willagency_MediaWhereInput;
};

export type Willagency_CollectionCreateInput = {
  audience?: InputMaybe<Scalars['String']['input']>;
  documents?: InputMaybe<Willagency_DocumentRelateToManyForCreateInput>;
  genre?: InputMaybe<Scalars['String']['input']>;
  id_nr?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willagency_MediaRelateToManyForCreateInput>;
  projekt_tags?: InputMaybe<Scalars['JSON']['input']>;
};

export type Willagency_CollectionManyRelationFilter = {
  every?: InputMaybe<Willagency_CollectionWhereInput>;
  none?: InputMaybe<Willagency_CollectionWhereInput>;
  some?: InputMaybe<Willagency_CollectionWhereInput>;
};

export type Willagency_CollectionOrderByInput = {
  audience?: InputMaybe<OrderDirection>;
  genre?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  id_nr?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  language?: InputMaybe<OrderDirection>;
};

export type Willagency_CollectionRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Willagency_CollectionWhereUniqueInput>>;
  create?: InputMaybe<Array<Willagency_CollectionCreateInput>>;
};

export type Willagency_CollectionRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Willagency_CollectionWhereUniqueInput>>;
  create?: InputMaybe<Array<Willagency_CollectionCreateInput>>;
  disconnect?: InputMaybe<Array<Willagency_CollectionWhereUniqueInput>>;
  set?: InputMaybe<Array<Willagency_CollectionWhereUniqueInput>>;
};

export type Willagency_CollectionRelateToOneForCreateInput = {
  connect?: InputMaybe<Willagency_CollectionWhereUniqueInput>;
  create?: InputMaybe<Willagency_CollectionCreateInput>;
};

export type Willagency_CollectionRelateToOneForUpdateInput = {
  connect?: InputMaybe<Willagency_CollectionWhereUniqueInput>;
  create?: InputMaybe<Willagency_CollectionCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Willagency_CollectionUpdateArgs = {
  data: Willagency_CollectionUpdateInput;
  where: Willagency_CollectionWhereUniqueInput;
};

export type Willagency_CollectionUpdateInput = {
  audience?: InputMaybe<Scalars['String']['input']>;
  documents?: InputMaybe<Willagency_DocumentRelateToManyForUpdateInput>;
  genre?: InputMaybe<Scalars['String']['input']>;
  id_nr?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willagency_MediaRelateToManyForUpdateInput>;
  projekt_tags?: InputMaybe<Scalars['JSON']['input']>;
};

export type Willagency_CollectionWhereInput = {
  AND?: InputMaybe<Array<Willagency_CollectionWhereInput>>;
  NOT?: InputMaybe<Array<Willagency_CollectionWhereInput>>;
  OR?: InputMaybe<Array<Willagency_CollectionWhereInput>>;
  audience?: InputMaybe<StringNullableFilter>;
  documents?: InputMaybe<Willagency_DocumentManyRelationFilter>;
  genre?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<IdFilter>;
  id_nr?: InputMaybe<StringNullableFilter>;
  label?: InputMaybe<StringFilter>;
  language?: InputMaybe<StringNullableFilter>;
  medias?: InputMaybe<Willagency_MediaManyRelationFilter>;
};

export type Willagency_CollectionWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Willagency_Document = {
  __typename?: 'willagency_Document';
  collection?: Maybe<Willagency_Collection>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Willagency_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  project_start?: Maybe<Scalars['String']['output']>;
  textUnits?: Maybe<Array<Willagency_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
};


export type Willagency_DocumentMediasArgs = {
  cursor?: InputMaybe<Willagency_MediaWhereUniqueInput>;
  orderBy?: Array<Willagency_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_MediaWhereInput;
};


export type Willagency_DocumentMediasCountArgs = {
  where?: Willagency_MediaWhereInput;
};


export type Willagency_DocumentTextUnitsArgs = {
  cursor?: InputMaybe<Willagency_TextUnitWhereUniqueInput>;
  orderBy?: Array<Willagency_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_TextUnitWhereInput;
};


export type Willagency_DocumentTextUnitsCountArgs = {
  where?: Willagency_TextUnitWhereInput;
};

export type Willagency_DocumentCreateInput = {
  collection?: InputMaybe<Willagency_CollectionRelateToOneForCreateInput>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willagency_MediaRelateToManyForCreateInput>;
  project_start?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<Willagency_TextUnitRelateToManyForCreateInput>;
};

export type Willagency_DocumentManyRelationFilter = {
  every?: InputMaybe<Willagency_DocumentWhereInput>;
  none?: InputMaybe<Willagency_DocumentWhereInput>;
  some?: InputMaybe<Willagency_DocumentWhereInput>;
};

export type Willagency_DocumentOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  project_start?: InputMaybe<OrderDirection>;
};

export type Willagency_DocumentRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Willagency_DocumentWhereUniqueInput>>;
  create?: InputMaybe<Array<Willagency_DocumentCreateInput>>;
};

export type Willagency_DocumentRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Willagency_DocumentWhereUniqueInput>>;
  create?: InputMaybe<Array<Willagency_DocumentCreateInput>>;
  disconnect?: InputMaybe<Array<Willagency_DocumentWhereUniqueInput>>;
  set?: InputMaybe<Array<Willagency_DocumentWhereUniqueInput>>;
};

export type Willagency_DocumentRelateToOneForCreateInput = {
  connect?: InputMaybe<Willagency_DocumentWhereUniqueInput>;
  create?: InputMaybe<Willagency_DocumentCreateInput>;
};

export type Willagency_DocumentRelateToOneForUpdateInput = {
  connect?: InputMaybe<Willagency_DocumentWhereUniqueInput>;
  create?: InputMaybe<Willagency_DocumentCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Willagency_DocumentUpdateArgs = {
  data: Willagency_DocumentUpdateInput;
  where: Willagency_DocumentWhereUniqueInput;
};

export type Willagency_DocumentUpdateInput = {
  collection?: InputMaybe<Willagency_CollectionRelateToOneForUpdateInput>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willagency_MediaRelateToManyForUpdateInput>;
  project_start?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<Willagency_TextUnitRelateToManyForUpdateInput>;
};

export type Willagency_DocumentWhereInput = {
  AND?: InputMaybe<Array<Willagency_DocumentWhereInput>>;
  NOT?: InputMaybe<Array<Willagency_DocumentWhereInput>>;
  OR?: InputMaybe<Array<Willagency_DocumentWhereInput>>;
  collection?: InputMaybe<Willagency_CollectionWhereInput>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringFilter>;
  medias?: InputMaybe<Willagency_MediaManyRelationFilter>;
  project_start?: InputMaybe<StringNullableFilter>;
  textUnits?: InputMaybe<Willagency_TextUnitManyRelationFilter>;
};

export type Willagency_DocumentWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Willagency_Media = {
  __typename?: 'willagency_Media';
  alt?: Maybe<Scalars['String']['output']>;
  audience?: Maybe<Scalars['String']['output']>;
  collections?: Maybe<Array<Willagency_Collection>>;
  collectionsCount?: Maybe<Scalars['Int']['output']>;
  documents?: Maybe<Array<Willagency_Document>>;
  documentsCount?: Maybe<Scalars['Int']['output']>;
  filepath?: Maybe<Scalars['String']['output']>;
  genre?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  id_nr?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  language?: Maybe<Scalars['String']['output']>;
  projekt_tags?: Maybe<Scalars['JSON']['output']>;
  sources?: Maybe<Array<Willagency_Source>>;
  sourcesCount?: Maybe<Scalars['Int']['output']>;
  textUnits?: Maybe<Array<Willagency_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};


export type Willagency_MediaCollectionsArgs = {
  cursor?: InputMaybe<Willagency_CollectionWhereUniqueInput>;
  orderBy?: Array<Willagency_CollectionOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_CollectionWhereInput;
};


export type Willagency_MediaCollectionsCountArgs = {
  where?: Willagency_CollectionWhereInput;
};


export type Willagency_MediaDocumentsArgs = {
  cursor?: InputMaybe<Willagency_DocumentWhereUniqueInput>;
  orderBy?: Array<Willagency_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_DocumentWhereInput;
};


export type Willagency_MediaDocumentsCountArgs = {
  where?: Willagency_DocumentWhereInput;
};


export type Willagency_MediaSourcesArgs = {
  cursor?: InputMaybe<Willagency_SourceWhereUniqueInput>;
  orderBy?: Array<Willagency_SourceOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_SourceWhereInput;
};


export type Willagency_MediaSourcesCountArgs = {
  where?: Willagency_SourceWhereInput;
};


export type Willagency_MediaTextUnitsArgs = {
  cursor?: InputMaybe<Willagency_TextUnitWhereUniqueInput>;
  orderBy?: Array<Willagency_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_TextUnitWhereInput;
};


export type Willagency_MediaTextUnitsCountArgs = {
  where?: Willagency_TextUnitWhereInput;
};

export type Willagency_MediaCreateInput = {
  alt?: InputMaybe<Scalars['String']['input']>;
  audience?: InputMaybe<Scalars['String']['input']>;
  collections?: InputMaybe<Willagency_CollectionRelateToManyForCreateInput>;
  documents?: InputMaybe<Willagency_DocumentRelateToManyForCreateInput>;
  filepath?: InputMaybe<Scalars['String']['input']>;
  genre?: InputMaybe<Scalars['String']['input']>;
  id_nr?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  projekt_tags?: InputMaybe<Scalars['JSON']['input']>;
  sources?: InputMaybe<Willagency_SourceRelateToManyForCreateInput>;
  textUnits?: InputMaybe<Willagency_TextUnitRelateToManyForCreateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Willagency_MediaManyRelationFilter = {
  every?: InputMaybe<Willagency_MediaWhereInput>;
  none?: InputMaybe<Willagency_MediaWhereInput>;
  some?: InputMaybe<Willagency_MediaWhereInput>;
};

export type Willagency_MediaOrderByInput = {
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

export type Willagency_MediaRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Willagency_MediaWhereUniqueInput>>;
  create?: InputMaybe<Array<Willagency_MediaCreateInput>>;
};

export type Willagency_MediaRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Willagency_MediaWhereUniqueInput>>;
  create?: InputMaybe<Array<Willagency_MediaCreateInput>>;
  disconnect?: InputMaybe<Array<Willagency_MediaWhereUniqueInput>>;
  set?: InputMaybe<Array<Willagency_MediaWhereUniqueInput>>;
};

export type Willagency_MediaUpdateArgs = {
  data: Willagency_MediaUpdateInput;
  where: Willagency_MediaWhereUniqueInput;
};

export type Willagency_MediaUpdateInput = {
  alt?: InputMaybe<Scalars['String']['input']>;
  audience?: InputMaybe<Scalars['String']['input']>;
  collections?: InputMaybe<Willagency_CollectionRelateToManyForUpdateInput>;
  documents?: InputMaybe<Willagency_DocumentRelateToManyForUpdateInput>;
  filepath?: InputMaybe<Scalars['String']['input']>;
  genre?: InputMaybe<Scalars['String']['input']>;
  id_nr?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  language?: InputMaybe<Scalars['String']['input']>;
  projekt_tags?: InputMaybe<Scalars['JSON']['input']>;
  sources?: InputMaybe<Willagency_SourceRelateToManyForUpdateInput>;
  textUnits?: InputMaybe<Willagency_TextUnitRelateToManyForUpdateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Willagency_MediaWhereInput = {
  AND?: InputMaybe<Array<Willagency_MediaWhereInput>>;
  NOT?: InputMaybe<Array<Willagency_MediaWhereInput>>;
  OR?: InputMaybe<Array<Willagency_MediaWhereInput>>;
  alt?: InputMaybe<StringFilter>;
  audience?: InputMaybe<StringNullableFilter>;
  collections?: InputMaybe<Willagency_CollectionManyRelationFilter>;
  documents?: InputMaybe<Willagency_DocumentManyRelationFilter>;
  filepath?: InputMaybe<StringFilter>;
  genre?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<IdFilter>;
  id_nr?: InputMaybe<StringNullableFilter>;
  label?: InputMaybe<StringFilter>;
  language?: InputMaybe<StringNullableFilter>;
  sources?: InputMaybe<Willagency_SourceManyRelationFilter>;
  textUnits?: InputMaybe<Willagency_TextUnitManyRelationFilter>;
  type?: InputMaybe<StringNullableFilter>;
};

export type Willagency_MediaWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Willagency_Source = {
  __typename?: 'willagency_Source';
  age?: Maybe<Scalars['Int']['output']>;
  city?: Maybe<Scalars['String']['output']>;
  country?: Maybe<Scalars['String']['output']>;
  date_of_birth?: Maybe<Scalars['String']['output']>;
  gender?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Willagency_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  textUnits?: Maybe<Array<Willagency_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
  type?: Maybe<Scalars['String']['output']>;
};


export type Willagency_SourceMediasArgs = {
  cursor?: InputMaybe<Willagency_MediaWhereUniqueInput>;
  orderBy?: Array<Willagency_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_MediaWhereInput;
};


export type Willagency_SourceMediasCountArgs = {
  where?: Willagency_MediaWhereInput;
};


export type Willagency_SourceTextUnitsArgs = {
  cursor?: InputMaybe<Willagency_TextUnitWhereUniqueInput>;
  orderBy?: Array<Willagency_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_TextUnitWhereInput;
};


export type Willagency_SourceTextUnitsCountArgs = {
  where?: Willagency_TextUnitWhereInput;
};

export type Willagency_SourceCreateInput = {
  age?: InputMaybe<Scalars['Int']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  date_of_birth?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willagency_MediaRelateToManyForCreateInput>;
  textUnits?: InputMaybe<Willagency_TextUnitRelateToManyForCreateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Willagency_SourceManyRelationFilter = {
  every?: InputMaybe<Willagency_SourceWhereInput>;
  none?: InputMaybe<Willagency_SourceWhereInput>;
  some?: InputMaybe<Willagency_SourceWhereInput>;
};

export type Willagency_SourceOrderByInput = {
  age?: InputMaybe<OrderDirection>;
  city?: InputMaybe<OrderDirection>;
  country?: InputMaybe<OrderDirection>;
  date_of_birth?: InputMaybe<OrderDirection>;
  gender?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  type?: InputMaybe<OrderDirection>;
};

export type Willagency_SourceRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Willagency_SourceWhereUniqueInput>>;
  create?: InputMaybe<Array<Willagency_SourceCreateInput>>;
};

export type Willagency_SourceRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Willagency_SourceWhereUniqueInput>>;
  create?: InputMaybe<Array<Willagency_SourceCreateInput>>;
  disconnect?: InputMaybe<Array<Willagency_SourceWhereUniqueInput>>;
  set?: InputMaybe<Array<Willagency_SourceWhereUniqueInput>>;
};

export type Willagency_SourceRelateToOneForCreateInput = {
  connect?: InputMaybe<Willagency_SourceWhereUniqueInput>;
  create?: InputMaybe<Willagency_SourceCreateInput>;
};

export type Willagency_SourceRelateToOneForUpdateInput = {
  connect?: InputMaybe<Willagency_SourceWhereUniqueInput>;
  create?: InputMaybe<Willagency_SourceCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Willagency_SourceUpdateArgs = {
  data: Willagency_SourceUpdateInput;
  where: Willagency_SourceWhereUniqueInput;
};

export type Willagency_SourceUpdateInput = {
  age?: InputMaybe<Scalars['Int']['input']>;
  city?: InputMaybe<Scalars['String']['input']>;
  country?: InputMaybe<Scalars['String']['input']>;
  date_of_birth?: InputMaybe<Scalars['String']['input']>;
  gender?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willagency_MediaRelateToManyForUpdateInput>;
  textUnits?: InputMaybe<Willagency_TextUnitRelateToManyForUpdateInput>;
  type?: InputMaybe<Scalars['String']['input']>;
};

export type Willagency_SourceWhereInput = {
  AND?: InputMaybe<Array<Willagency_SourceWhereInput>>;
  NOT?: InputMaybe<Array<Willagency_SourceWhereInput>>;
  OR?: InputMaybe<Array<Willagency_SourceWhereInput>>;
  age?: InputMaybe<IntNullableFilter>;
  city?: InputMaybe<StringNullableFilter>;
  country?: InputMaybe<StringNullableFilter>;
  date_of_birth?: InputMaybe<StringNullableFilter>;
  gender?: InputMaybe<StringNullableFilter>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringFilter>;
  medias?: InputMaybe<Willagency_MediaManyRelationFilter>;
  textUnits?: InputMaybe<Willagency_TextUnitManyRelationFilter>;
  type?: InputMaybe<StringNullableFilter>;
};

export type Willagency_SourceWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Willagency_TextUnit = {
  __typename?: 'willagency_TextUnit';
  cluster?: Maybe<Scalars['String']['output']>;
  clusterProbability?: Maybe<Scalars['Float']['output']>;
  content?: Maybe<Scalars['String']['output']>;
  document?: Maybe<Willagency_Document>;
  embedding?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  indexInDocument?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  medias?: Maybe<Array<Willagency_Media>>;
  mediasCount?: Maybe<Scalars['Int']['output']>;
  parent?: Maybe<Willagency_TextUnit>;
  source?: Maybe<Willagency_Source>;
  tags?: Maybe<Scalars['JSON']['output']>;
  vector?: Maybe<Scalars['JSON']['output']>;
};


export type Willagency_TextUnitMediasArgs = {
  cursor?: InputMaybe<Willagency_MediaWhereUniqueInput>;
  orderBy?: Array<Willagency_MediaOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Willagency_MediaWhereInput;
};


export type Willagency_TextUnitMediasCountArgs = {
  where?: Willagency_MediaWhereInput;
};

export type Willagency_TextUnitCreateInput = {
  cluster?: InputMaybe<Scalars['String']['input']>;
  clusterProbability?: InputMaybe<Scalars['Float']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Willagency_DocumentRelateToOneForCreateInput>;
  embedding?: InputMaybe<Scalars['JSON']['input']>;
  indexInDocument?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willagency_MediaRelateToManyForCreateInput>;
  parent?: InputMaybe<Willagency_TextUnitRelateToOneForCreateInput>;
  source?: InputMaybe<Willagency_SourceRelateToOneForCreateInput>;
  tags?: InputMaybe<Scalars['JSON']['input']>;
  vector?: InputMaybe<Scalars['JSON']['input']>;
};

export type Willagency_TextUnitManyRelationFilter = {
  every?: InputMaybe<Willagency_TextUnitWhereInput>;
  none?: InputMaybe<Willagency_TextUnitWhereInput>;
  some?: InputMaybe<Willagency_TextUnitWhereInput>;
};

export type Willagency_TextUnitOrderByInput = {
  cluster?: InputMaybe<OrderDirection>;
  clusterProbability?: InputMaybe<OrderDirection>;
  content?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  indexInDocument?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
};

export type Willagency_TextUnitRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Willagency_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<Willagency_TextUnitCreateInput>>;
};

export type Willagency_TextUnitRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Willagency_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<Willagency_TextUnitCreateInput>>;
  disconnect?: InputMaybe<Array<Willagency_TextUnitWhereUniqueInput>>;
  set?: InputMaybe<Array<Willagency_TextUnitWhereUniqueInput>>;
};

export type Willagency_TextUnitRelateToOneForCreateInput = {
  connect?: InputMaybe<Willagency_TextUnitWhereUniqueInput>;
  create?: InputMaybe<Willagency_TextUnitCreateInput>;
};

export type Willagency_TextUnitRelateToOneForUpdateInput = {
  connect?: InputMaybe<Willagency_TextUnitWhereUniqueInput>;
  create?: InputMaybe<Willagency_TextUnitCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Willagency_TextUnitUpdateArgs = {
  data: Willagency_TextUnitUpdateInput;
  where: Willagency_TextUnitWhereUniqueInput;
};

export type Willagency_TextUnitUpdateInput = {
  cluster?: InputMaybe<Scalars['String']['input']>;
  clusterProbability?: InputMaybe<Scalars['Float']['input']>;
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Willagency_DocumentRelateToOneForUpdateInput>;
  embedding?: InputMaybe<Scalars['JSON']['input']>;
  indexInDocument?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  medias?: InputMaybe<Willagency_MediaRelateToManyForUpdateInput>;
  parent?: InputMaybe<Willagency_TextUnitRelateToOneForUpdateInput>;
  source?: InputMaybe<Willagency_SourceRelateToOneForUpdateInput>;
  tags?: InputMaybe<Scalars['JSON']['input']>;
  vector?: InputMaybe<Scalars['JSON']['input']>;
};

export type Willagency_TextUnitWhereInput = {
  AND?: InputMaybe<Array<Willagency_TextUnitWhereInput>>;
  NOT?: InputMaybe<Array<Willagency_TextUnitWhereInput>>;
  OR?: InputMaybe<Array<Willagency_TextUnitWhereInput>>;
  cluster?: InputMaybe<StringFilter>;
  clusterProbability?: InputMaybe<FloatNullableFilter>;
  content?: InputMaybe<StringFilter>;
  document?: InputMaybe<Willagency_DocumentWhereInput>;
  id?: InputMaybe<IdFilter>;
  indexInDocument?: InputMaybe<StringFilter>;
  label?: InputMaybe<StringFilter>;
  medias?: InputMaybe<Willagency_MediaManyRelationFilter>;
  parent?: InputMaybe<Willagency_TextUnitWhereInput>;
  source?: InputMaybe<Willagency_SourceWhereInput>;
};

export type Willagency_TextUnitWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type DataSetsInDataTasksQueryVariables = Exact<{ [key: string]: never; }>;


export type DataSetsInDataTasksQuery = { __typename?: 'Query', dataSets?: Array<{ __typename?: 'DataSet', id: string, name?: string | null, slug?: string | null, originalData?: { __typename?: 'FileFieldOutput', filename: string, filesize: number } | null }> | null };

export type DataSetImportLogQueryVariables = Exact<{
  where: DataSetWhereUniqueInput;
}>;


export type DataSetImportLogQuery = { __typename?: 'Query', dataSet?: { __typename?: 'DataSet', status?: number | null, importLog?: any | null, extraFieldsSchema?: any | null } | null };


export const DataSetsInDataTasksDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DataSetsInDataTasks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dataSets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"originalData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"filesize"}}]}}]}}]}}]} as unknown as DocumentNode<DataSetsInDataTasksQuery, DataSetsInDataTasksQueryVariables>;
export const DataSetImportLogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DataSetImportLog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"where"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DataSetWhereUniqueInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dataSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"Variable","name":{"kind":"Name","value":"where"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"importLog"}},{"kind":"Field","name":{"kind":"Name","value":"extraFieldsSchema"}}]}}]}}]} as unknown as DocumentNode<DataSetImportLogQuery, DataSetImportLogQueryVariables>;