/* eslint-disable */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';
export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = {
  [_ in K]?: never;
};
export type Incremental<T> =
  | T
  | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string };
  String: { input: string; output: string };
  Boolean: { input: boolean; output: boolean };
  Int: { input: number; output: number };
  Float: { input: number; output: number };
  CalendarDay: { input: any; output: any };
  DateTime: { input: any; output: any };
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: { input: any; output: any };
  /** The `Upload` scalar type represents a file upload. */
  Upload: { input: any; output: any };
};

export type AuthenticatedItem = User;

export type CalendarDayNullableFilter = {
  equals?: InputMaybe<Scalars['CalendarDay']['input']>;
  gt?: InputMaybe<Scalars['CalendarDay']['input']>;
  gte?: InputMaybe<Scalars['CalendarDay']['input']>;
  in?: InputMaybe<Array<Scalars['CalendarDay']['input']>>;
  lt?: InputMaybe<Scalars['CalendarDay']['input']>;
  lte?: InputMaybe<Scalars['CalendarDay']['input']>;
  not?: InputMaybe<CalendarDayNullableFilter>;
  notIn?: InputMaybe<Array<Scalars['CalendarDay']['input']>>;
};

export type CreateInitialUserInput = {
  email?: InputMaybe<Scalars['String']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  password?: InputMaybe<Scalars['String']['input']>;
  role?: InputMaybe<Scalars['String']['input']>;
};

export type DataSet = {
  __typename?: 'DataSet';
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  originalData?: Maybe<FileFieldOutput>;
  slug?: Maybe<Scalars['String']['output']>;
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
  name?: InputMaybe<Scalars['String']['input']>;
  originalData?: InputMaybe<FileFieldInput>;
  slug?: InputMaybe<Scalars['String']['input']>;
  users?: InputMaybe<UserRelateToManyForCreateInput>;
};

export type DataSetManyRelationFilter = {
  every?: InputMaybe<DataSetWhereInput>;
  none?: InputMaybe<DataSetWhereInput>;
  some?: InputMaybe<DataSetWhereInput>;
};

export type DataSetOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  name?: InputMaybe<OrderDirection>;
  slug?: InputMaybe<OrderDirection>;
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
  name?: InputMaybe<Scalars['String']['input']>;
  originalData?: InputMaybe<FileFieldInput>;
  slug?: InputMaybe<Scalars['String']['input']>;
  users?: InputMaybe<UserRelateToManyForUpdateInput>;
};

export type DataSetWhereInput = {
  AND?: InputMaybe<Array<DataSetWhereInput>>;
  NOT?: InputMaybe<Array<DataSetWhereInput>>;
  OR?: InputMaybe<Array<DataSetWhereInput>>;
  id?: InputMaybe<IdFilter>;
  name?: InputMaybe<StringFilter>;
  slug?: InputMaybe<StringFilter>;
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
  Hidden = 'hidden',
}

export enum KeystoneAdminUiFieldMetaIsNonNull {
  Create = 'create',
  Read = 'read',
  Update = 'update',
}

export type KeystoneAdminUiFieldMetaItemView = {
  __typename?: 'KeystoneAdminUIFieldMetaItemView';
  fieldMode?: Maybe<KeystoneAdminUiFieldMetaItemViewFieldMode>;
  fieldPosition?: Maybe<KeystoneAdminUiFieldMetaItemViewFieldPosition>;
};

export enum KeystoneAdminUiFieldMetaItemViewFieldMode {
  Edit = 'edit',
  Hidden = 'hidden',
  Read = 'read',
}

export enum KeystoneAdminUiFieldMetaItemViewFieldPosition {
  Form = 'form',
  Sidebar = 'sidebar',
}

export type KeystoneAdminUiFieldMetaListView = {
  __typename?: 'KeystoneAdminUIFieldMetaListView';
  fieldMode: KeystoneAdminUiFieldMetaListViewFieldMode;
};

export enum KeystoneAdminUiFieldMetaListViewFieldMode {
  Hidden = 'hidden',
  Read = 'read',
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
  Desc = 'DESC',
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
  createDataset1Documents?: Maybe<Array<Maybe<Dataset_1_Document>>>;
  createDataset1Tags?: Maybe<Array<Maybe<Dataset_1_Tag>>>;
  createDataset1TextUnits?: Maybe<Array<Maybe<Dataset_1_TextUnit>>>;
  createInitialUser: UserAuthenticationWithPasswordSuccess;
  createUser?: Maybe<User>;
  createUsers?: Maybe<Array<Maybe<User>>>;
  createWillAndAgencyDocuments?: Maybe<Array<Maybe<WillAndAgency_Document>>>;
  createWillAndAgencyTags?: Maybe<Array<Maybe<WillAndAgency_Tag>>>;
  createWillAndAgencyTextUnits?: Maybe<Array<Maybe<WillAndAgency_TextUnit>>>;
  createdataset_1_Document?: Maybe<Dataset_1_Document>;
  createdataset_1_Tag?: Maybe<Dataset_1_Tag>;
  createdataset_1_TextUnit?: Maybe<Dataset_1_TextUnit>;
  createwillAndAgency_Document?: Maybe<WillAndAgency_Document>;
  createwillAndAgency_Tag?: Maybe<WillAndAgency_Tag>;
  createwillAndAgency_TextUnit?: Maybe<WillAndAgency_TextUnit>;
  deleteDataSet?: Maybe<DataSet>;
  deleteDataSets?: Maybe<Array<Maybe<DataSet>>>;
  deleteDataset1Documents?: Maybe<Array<Maybe<Dataset_1_Document>>>;
  deleteDataset1Tags?: Maybe<Array<Maybe<Dataset_1_Tag>>>;
  deleteDataset1TextUnits?: Maybe<Array<Maybe<Dataset_1_TextUnit>>>;
  deleteUser?: Maybe<User>;
  deleteUsers?: Maybe<Array<Maybe<User>>>;
  deleteWillAndAgencyDocuments?: Maybe<Array<Maybe<WillAndAgency_Document>>>;
  deleteWillAndAgencyTags?: Maybe<Array<Maybe<WillAndAgency_Tag>>>;
  deleteWillAndAgencyTextUnits?: Maybe<Array<Maybe<WillAndAgency_TextUnit>>>;
  deletedataset_1_Document?: Maybe<Dataset_1_Document>;
  deletedataset_1_Tag?: Maybe<Dataset_1_Tag>;
  deletedataset_1_TextUnit?: Maybe<Dataset_1_TextUnit>;
  deletewillAndAgency_Document?: Maybe<WillAndAgency_Document>;
  deletewillAndAgency_Tag?: Maybe<WillAndAgency_Tag>;
  deletewillAndAgency_TextUnit?: Maybe<WillAndAgency_TextUnit>;
  endSession: Scalars['Boolean']['output'];
  updateDataSet?: Maybe<DataSet>;
  updateDataSets?: Maybe<Array<Maybe<DataSet>>>;
  updateDataset1Documents?: Maybe<Array<Maybe<Dataset_1_Document>>>;
  updateDataset1Tags?: Maybe<Array<Maybe<Dataset_1_Tag>>>;
  updateDataset1TextUnits?: Maybe<Array<Maybe<Dataset_1_TextUnit>>>;
  updateUser?: Maybe<User>;
  updateUsers?: Maybe<Array<Maybe<User>>>;
  updateWillAndAgencyDocuments?: Maybe<Array<Maybe<WillAndAgency_Document>>>;
  updateWillAndAgencyTags?: Maybe<Array<Maybe<WillAndAgency_Tag>>>;
  updateWillAndAgencyTextUnits?: Maybe<Array<Maybe<WillAndAgency_TextUnit>>>;
  updatedataset_1_Document?: Maybe<Dataset_1_Document>;
  updatedataset_1_Tag?: Maybe<Dataset_1_Tag>;
  updatedataset_1_TextUnit?: Maybe<Dataset_1_TextUnit>;
  updatewillAndAgency_Document?: Maybe<WillAndAgency_Document>;
  updatewillAndAgency_Tag?: Maybe<WillAndAgency_Tag>;
  updatewillAndAgency_TextUnit?: Maybe<WillAndAgency_TextUnit>;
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

export type MutationCreateDataset1DocumentsArgs = {
  data: Array<Dataset_1_DocumentCreateInput>;
};

export type MutationCreateDataset1TagsArgs = {
  data: Array<Dataset_1_TagCreateInput>;
};

export type MutationCreateDataset1TextUnitsArgs = {
  data: Array<Dataset_1_TextUnitCreateInput>;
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

export type MutationCreateWillAndAgencyDocumentsArgs = {
  data: Array<WillAndAgency_DocumentCreateInput>;
};

export type MutationCreateWillAndAgencyTagsArgs = {
  data: Array<WillAndAgency_TagCreateInput>;
};

export type MutationCreateWillAndAgencyTextUnitsArgs = {
  data: Array<WillAndAgency_TextUnitCreateInput>;
};

export type MutationCreatedataset_1_DocumentArgs = {
  data: Dataset_1_DocumentCreateInput;
};

export type MutationCreatedataset_1_TagArgs = {
  data: Dataset_1_TagCreateInput;
};

export type MutationCreatedataset_1_TextUnitArgs = {
  data: Dataset_1_TextUnitCreateInput;
};

export type MutationCreatewillAndAgency_DocumentArgs = {
  data: WillAndAgency_DocumentCreateInput;
};

export type MutationCreatewillAndAgency_TagArgs = {
  data: WillAndAgency_TagCreateInput;
};

export type MutationCreatewillAndAgency_TextUnitArgs = {
  data: WillAndAgency_TextUnitCreateInput;
};

export type MutationDeleteDataSetArgs = {
  where: DataSetWhereUniqueInput;
};

export type MutationDeleteDataSetsArgs = {
  where: Array<DataSetWhereUniqueInput>;
};

export type MutationDeleteDataset1DocumentsArgs = {
  where: Array<Dataset_1_DocumentWhereUniqueInput>;
};

export type MutationDeleteDataset1TagsArgs = {
  where: Array<Dataset_1_TagWhereUniqueInput>;
};

export type MutationDeleteDataset1TextUnitsArgs = {
  where: Array<Dataset_1_TextUnitWhereUniqueInput>;
};

export type MutationDeleteUserArgs = {
  where: UserWhereUniqueInput;
};

export type MutationDeleteUsersArgs = {
  where: Array<UserWhereUniqueInput>;
};

export type MutationDeleteWillAndAgencyDocumentsArgs = {
  where: Array<WillAndAgency_DocumentWhereUniqueInput>;
};

export type MutationDeleteWillAndAgencyTagsArgs = {
  where: Array<WillAndAgency_TagWhereUniqueInput>;
};

export type MutationDeleteWillAndAgencyTextUnitsArgs = {
  where: Array<WillAndAgency_TextUnitWhereUniqueInput>;
};

export type MutationDeletedataset_1_DocumentArgs = {
  where: Dataset_1_DocumentWhereUniqueInput;
};

export type MutationDeletedataset_1_TagArgs = {
  where: Dataset_1_TagWhereUniqueInput;
};

export type MutationDeletedataset_1_TextUnitArgs = {
  where: Dataset_1_TextUnitWhereUniqueInput;
};

export type MutationDeletewillAndAgency_DocumentArgs = {
  where: WillAndAgency_DocumentWhereUniqueInput;
};

export type MutationDeletewillAndAgency_TagArgs = {
  where: WillAndAgency_TagWhereUniqueInput;
};

export type MutationDeletewillAndAgency_TextUnitArgs = {
  where: WillAndAgency_TextUnitWhereUniqueInput;
};

export type MutationUpdateDataSetArgs = {
  data: DataSetUpdateInput;
  where: DataSetWhereUniqueInput;
};

export type MutationUpdateDataSetsArgs = {
  data: Array<DataSetUpdateArgs>;
};

export type MutationUpdateDataset1DocumentsArgs = {
  data: Array<Dataset_1_DocumentUpdateArgs>;
};

export type MutationUpdateDataset1TagsArgs = {
  data: Array<Dataset_1_TagUpdateArgs>;
};

export type MutationUpdateDataset1TextUnitsArgs = {
  data: Array<Dataset_1_TextUnitUpdateArgs>;
};

export type MutationUpdateUserArgs = {
  data: UserUpdateInput;
  where: UserWhereUniqueInput;
};

export type MutationUpdateUsersArgs = {
  data: Array<UserUpdateArgs>;
};

export type MutationUpdateWillAndAgencyDocumentsArgs = {
  data: Array<WillAndAgency_DocumentUpdateArgs>;
};

export type MutationUpdateWillAndAgencyTagsArgs = {
  data: Array<WillAndAgency_TagUpdateArgs>;
};

export type MutationUpdateWillAndAgencyTextUnitsArgs = {
  data: Array<WillAndAgency_TextUnitUpdateArgs>;
};

export type MutationUpdatedataset_1_DocumentArgs = {
  data: Dataset_1_DocumentUpdateInput;
  where: Dataset_1_DocumentWhereUniqueInput;
};

export type MutationUpdatedataset_1_TagArgs = {
  data: Dataset_1_TagUpdateInput;
  where: Dataset_1_TagWhereUniqueInput;
};

export type MutationUpdatedataset_1_TextUnitArgs = {
  data: Dataset_1_TextUnitUpdateInput;
  where: Dataset_1_TextUnitWhereUniqueInput;
};

export type MutationUpdatewillAndAgency_DocumentArgs = {
  data: WillAndAgency_DocumentUpdateInput;
  where: WillAndAgency_DocumentWhereUniqueInput;
};

export type MutationUpdatewillAndAgency_TagArgs = {
  data: WillAndAgency_TagUpdateInput;
  where: WillAndAgency_TagWhereUniqueInput;
};

export type MutationUpdatewillAndAgency_TextUnitArgs = {
  data: WillAndAgency_TextUnitUpdateInput;
  where: WillAndAgency_TextUnitWhereUniqueInput;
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
  Desc = 'desc',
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
  dataset1Documents?: Maybe<Array<Dataset_1_Document>>;
  dataset1DocumentsCount?: Maybe<Scalars['Int']['output']>;
  dataset1Tags?: Maybe<Array<Dataset_1_Tag>>;
  dataset1TagsCount?: Maybe<Scalars['Int']['output']>;
  dataset1TextUnits?: Maybe<Array<Dataset_1_TextUnit>>;
  dataset1TextUnitsCount?: Maybe<Scalars['Int']['output']>;
  dataset_1_Document?: Maybe<Dataset_1_Document>;
  dataset_1_Tag?: Maybe<Dataset_1_Tag>;
  dataset_1_TextUnit?: Maybe<Dataset_1_TextUnit>;
  keystone: KeystoneMeta;
  user?: Maybe<User>;
  users?: Maybe<Array<User>>;
  usersCount?: Maybe<Scalars['Int']['output']>;
  willAndAgencyDocuments?: Maybe<Array<WillAndAgency_Document>>;
  willAndAgencyDocumentsCount?: Maybe<Scalars['Int']['output']>;
  willAndAgencyTags?: Maybe<Array<WillAndAgency_Tag>>;
  willAndAgencyTagsCount?: Maybe<Scalars['Int']['output']>;
  willAndAgencyTextUnits?: Maybe<Array<WillAndAgency_TextUnit>>;
  willAndAgencyTextUnitsCount?: Maybe<Scalars['Int']['output']>;
  willAndAgency_Document?: Maybe<WillAndAgency_Document>;
  willAndAgency_Tag?: Maybe<WillAndAgency_Tag>;
  willAndAgency_TextUnit?: Maybe<WillAndAgency_TextUnit>;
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

export type QueryDataset1DocumentsArgs = {
  cursor?: InputMaybe<Dataset_1_DocumentWhereUniqueInput>;
  orderBy?: Array<Dataset_1_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Dataset_1_DocumentWhereInput;
};

export type QueryDataset1DocumentsCountArgs = {
  where?: Dataset_1_DocumentWhereInput;
};

export type QueryDataset1TagsArgs = {
  cursor?: InputMaybe<Dataset_1_TagWhereUniqueInput>;
  orderBy?: Array<Dataset_1_TagOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Dataset_1_TagWhereInput;
};

export type QueryDataset1TagsCountArgs = {
  where?: Dataset_1_TagWhereInput;
};

export type QueryDataset1TextUnitsArgs = {
  cursor?: InputMaybe<Dataset_1_TextUnitWhereUniqueInput>;
  orderBy?: Array<Dataset_1_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Dataset_1_TextUnitWhereInput;
};

export type QueryDataset1TextUnitsCountArgs = {
  where?: Dataset_1_TextUnitWhereInput;
};

export type QueryDataset_1_DocumentArgs = {
  where: Dataset_1_DocumentWhereUniqueInput;
};

export type QueryDataset_1_TagArgs = {
  where: Dataset_1_TagWhereUniqueInput;
};

export type QueryDataset_1_TextUnitArgs = {
  where: Dataset_1_TextUnitWhereUniqueInput;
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

export type QueryWillAndAgencyDocumentsArgs = {
  cursor?: InputMaybe<WillAndAgency_DocumentWhereUniqueInput>;
  orderBy?: Array<WillAndAgency_DocumentOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: WillAndAgency_DocumentWhereInput;
};

export type QueryWillAndAgencyDocumentsCountArgs = {
  where?: WillAndAgency_DocumentWhereInput;
};

export type QueryWillAndAgencyTagsArgs = {
  cursor?: InputMaybe<WillAndAgency_TagWhereUniqueInput>;
  orderBy?: Array<WillAndAgency_TagOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: WillAndAgency_TagWhereInput;
};

export type QueryWillAndAgencyTagsCountArgs = {
  where?: WillAndAgency_TagWhereInput;
};

export type QueryWillAndAgencyTextUnitsArgs = {
  cursor?: InputMaybe<WillAndAgency_TextUnitWhereUniqueInput>;
  orderBy?: Array<WillAndAgency_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: WillAndAgency_TextUnitWhereInput;
};

export type QueryWillAndAgencyTextUnitsCountArgs = {
  where?: WillAndAgency_TextUnitWhereInput;
};

export type QueryWillAndAgency_DocumentArgs = {
  where: WillAndAgency_DocumentWhereUniqueInput;
};

export type QueryWillAndAgency_TagArgs = {
  where: WillAndAgency_TagWhereUniqueInput;
};

export type QueryWillAndAgency_TextUnitArgs = {
  where: WillAndAgency_TextUnitWhereUniqueInput;
};

export enum QueryMode {
  Default = 'default',
  Insensitive = 'insensitive',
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
  not?: InputMaybe<NestedStringFilter>;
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

export type UserAuthenticationWithPasswordResult =
  | UserAuthenticationWithPasswordFailure
  | UserAuthenticationWithPasswordSuccess;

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

export type Dataset_1_Document = {
  __typename?: 'dataset_1_Document';
  bar?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  start?: Maybe<Scalars['CalendarDay']['output']>;
  textUnits?: Maybe<Array<Dataset_1_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
  yeah?: Maybe<Scalars['Int']['output']>;
};

export type Dataset_1_DocumentTextUnitsArgs = {
  cursor?: InputMaybe<Dataset_1_TextUnitWhereUniqueInput>;
  orderBy?: Array<Dataset_1_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Dataset_1_TextUnitWhereInput;
};

export type Dataset_1_DocumentTextUnitsCountArgs = {
  where?: Dataset_1_TextUnitWhereInput;
};

export type Dataset_1_DocumentCreateInput = {
  bar?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  start?: InputMaybe<Scalars['CalendarDay']['input']>;
  textUnits?: InputMaybe<Dataset_1_TextUnitRelateToManyForCreateInput>;
  yeah?: InputMaybe<Scalars['Int']['input']>;
};

export type Dataset_1_DocumentOrderByInput = {
  bar?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  start?: InputMaybe<OrderDirection>;
  yeah?: InputMaybe<OrderDirection>;
};

export type Dataset_1_DocumentRelateToOneForCreateInput = {
  connect?: InputMaybe<Dataset_1_DocumentWhereUniqueInput>;
  create?: InputMaybe<Dataset_1_DocumentCreateInput>;
};

export type Dataset_1_DocumentRelateToOneForUpdateInput = {
  connect?: InputMaybe<Dataset_1_DocumentWhereUniqueInput>;
  create?: InputMaybe<Dataset_1_DocumentCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type Dataset_1_DocumentUpdateArgs = {
  data: Dataset_1_DocumentUpdateInput;
  where: Dataset_1_DocumentWhereUniqueInput;
};

export type Dataset_1_DocumentUpdateInput = {
  bar?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  start?: InputMaybe<Scalars['CalendarDay']['input']>;
  textUnits?: InputMaybe<Dataset_1_TextUnitRelateToManyForUpdateInput>;
  yeah?: InputMaybe<Scalars['Int']['input']>;
};

export type Dataset_1_DocumentWhereInput = {
  AND?: InputMaybe<Array<Dataset_1_DocumentWhereInput>>;
  NOT?: InputMaybe<Array<Dataset_1_DocumentWhereInput>>;
  OR?: InputMaybe<Array<Dataset_1_DocumentWhereInput>>;
  bar?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringFilter>;
  start?: InputMaybe<CalendarDayNullableFilter>;
  textUnits?: InputMaybe<Dataset_1_TextUnitManyRelationFilter>;
  yeah?: InputMaybe<IntNullableFilter>;
};

export type Dataset_1_DocumentWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Dataset_1_Tag = {
  __typename?: 'dataset_1_Tag';
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  textUnits?: Maybe<Array<Dataset_1_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
};

export type Dataset_1_TagTextUnitsArgs = {
  cursor?: InputMaybe<Dataset_1_TextUnitWhereUniqueInput>;
  orderBy?: Array<Dataset_1_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Dataset_1_TextUnitWhereInput;
};

export type Dataset_1_TagTextUnitsCountArgs = {
  where?: Dataset_1_TextUnitWhereInput;
};

export type Dataset_1_TagCreateInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<Dataset_1_TextUnitRelateToManyForCreateInput>;
};

export type Dataset_1_TagManyRelationFilter = {
  every?: InputMaybe<Dataset_1_TagWhereInput>;
  none?: InputMaybe<Dataset_1_TagWhereInput>;
  some?: InputMaybe<Dataset_1_TagWhereInput>;
};

export type Dataset_1_TagOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  name?: InputMaybe<OrderDirection>;
};

export type Dataset_1_TagRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Dataset_1_TagWhereUniqueInput>>;
  create?: InputMaybe<Array<Dataset_1_TagCreateInput>>;
};

export type Dataset_1_TagRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Dataset_1_TagWhereUniqueInput>>;
  create?: InputMaybe<Array<Dataset_1_TagCreateInput>>;
  disconnect?: InputMaybe<Array<Dataset_1_TagWhereUniqueInput>>;
  set?: InputMaybe<Array<Dataset_1_TagWhereUniqueInput>>;
};

export type Dataset_1_TagUpdateArgs = {
  data: Dataset_1_TagUpdateInput;
  where: Dataset_1_TagWhereUniqueInput;
};

export type Dataset_1_TagUpdateInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<Dataset_1_TextUnitRelateToManyForUpdateInput>;
};

export type Dataset_1_TagWhereInput = {
  AND?: InputMaybe<Array<Dataset_1_TagWhereInput>>;
  NOT?: InputMaybe<Array<Dataset_1_TagWhereInput>>;
  OR?: InputMaybe<Array<Dataset_1_TagWhereInput>>;
  id?: InputMaybe<IdFilter>;
  name?: InputMaybe<StringFilter>;
  textUnits?: InputMaybe<Dataset_1_TextUnitManyRelationFilter>;
};

export type Dataset_1_TagWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Dataset_1_TextUnit = {
  __typename?: 'dataset_1_TextUnit';
  content?: Maybe<Scalars['String']['output']>;
  document?: Maybe<Dataset_1_Document>;
  foo?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  indexInDocument?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  tags?: Maybe<Array<Dataset_1_Tag>>;
  tagsCount?: Maybe<Scalars['Int']['output']>;
};

export type Dataset_1_TextUnitTagsArgs = {
  cursor?: InputMaybe<Dataset_1_TagWhereUniqueInput>;
  orderBy?: Array<Dataset_1_TagOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Dataset_1_TagWhereInput;
};

export type Dataset_1_TextUnitTagsCountArgs = {
  where?: Dataset_1_TagWhereInput;
};

export type Dataset_1_TextUnitCreateInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Dataset_1_DocumentRelateToOneForCreateInput>;
  foo?: InputMaybe<Scalars['String']['input']>;
  indexInDocument?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Dataset_1_TagRelateToManyForCreateInput>;
};

export type Dataset_1_TextUnitManyRelationFilter = {
  every?: InputMaybe<Dataset_1_TextUnitWhereInput>;
  none?: InputMaybe<Dataset_1_TextUnitWhereInput>;
  some?: InputMaybe<Dataset_1_TextUnitWhereInput>;
};

export type Dataset_1_TextUnitOrderByInput = {
  content?: InputMaybe<OrderDirection>;
  foo?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  indexInDocument?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
};

export type Dataset_1_TextUnitRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Dataset_1_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<Dataset_1_TextUnitCreateInput>>;
};

export type Dataset_1_TextUnitRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Dataset_1_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<Dataset_1_TextUnitCreateInput>>;
  disconnect?: InputMaybe<Array<Dataset_1_TextUnitWhereUniqueInput>>;
  set?: InputMaybe<Array<Dataset_1_TextUnitWhereUniqueInput>>;
};

export type Dataset_1_TextUnitUpdateArgs = {
  data: Dataset_1_TextUnitUpdateInput;
  where: Dataset_1_TextUnitWhereUniqueInput;
};

export type Dataset_1_TextUnitUpdateInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Dataset_1_DocumentRelateToOneForUpdateInput>;
  foo?: InputMaybe<Scalars['String']['input']>;
  indexInDocument?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<Dataset_1_TagRelateToManyForUpdateInput>;
};

export type Dataset_1_TextUnitWhereInput = {
  AND?: InputMaybe<Array<Dataset_1_TextUnitWhereInput>>;
  NOT?: InputMaybe<Array<Dataset_1_TextUnitWhereInput>>;
  OR?: InputMaybe<Array<Dataset_1_TextUnitWhereInput>>;
  content?: InputMaybe<StringFilter>;
  document?: InputMaybe<Dataset_1_DocumentWhereInput>;
  foo?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  indexInDocument?: InputMaybe<StringFilter>;
  label?: InputMaybe<StringFilter>;
  tags?: InputMaybe<Dataset_1_TagManyRelationFilter>;
};

export type Dataset_1_TextUnitWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type WillAndAgency_Document = {
  __typename?: 'willAndAgency_Document';
  extra?: Maybe<Scalars['Int']['output']>;
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  producers?: Maybe<Scalars['String']['output']>;
  projectStart?: Maybe<Scalars['CalendarDay']['output']>;
  textUnits?: Maybe<Array<WillAndAgency_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
};

export type WillAndAgency_DocumentTextUnitsArgs = {
  cursor?: InputMaybe<WillAndAgency_TextUnitWhereUniqueInput>;
  orderBy?: Array<WillAndAgency_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: WillAndAgency_TextUnitWhereInput;
};

export type WillAndAgency_DocumentTextUnitsCountArgs = {
  where?: WillAndAgency_TextUnitWhereInput;
};

export type WillAndAgency_DocumentCreateInput = {
  extra?: InputMaybe<Scalars['Int']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  producers?: InputMaybe<Scalars['String']['input']>;
  projectStart?: InputMaybe<Scalars['CalendarDay']['input']>;
  textUnits?: InputMaybe<WillAndAgency_TextUnitRelateToManyForCreateInput>;
};

export type WillAndAgency_DocumentOrderByInput = {
  extra?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  producers?: InputMaybe<OrderDirection>;
  projectStart?: InputMaybe<OrderDirection>;
};

export type WillAndAgency_DocumentRelateToOneForCreateInput = {
  connect?: InputMaybe<WillAndAgency_DocumentWhereUniqueInput>;
  create?: InputMaybe<WillAndAgency_DocumentCreateInput>;
};

export type WillAndAgency_DocumentRelateToOneForUpdateInput = {
  connect?: InputMaybe<WillAndAgency_DocumentWhereUniqueInput>;
  create?: InputMaybe<WillAndAgency_DocumentCreateInput>;
  disconnect?: InputMaybe<Scalars['Boolean']['input']>;
};

export type WillAndAgency_DocumentUpdateArgs = {
  data: WillAndAgency_DocumentUpdateInput;
  where: WillAndAgency_DocumentWhereUniqueInput;
};

export type WillAndAgency_DocumentUpdateInput = {
  extra?: InputMaybe<Scalars['Int']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  producers?: InputMaybe<Scalars['String']['input']>;
  projectStart?: InputMaybe<Scalars['CalendarDay']['input']>;
  textUnits?: InputMaybe<WillAndAgency_TextUnitRelateToManyForUpdateInput>;
};

export type WillAndAgency_DocumentWhereInput = {
  AND?: InputMaybe<Array<WillAndAgency_DocumentWhereInput>>;
  NOT?: InputMaybe<Array<WillAndAgency_DocumentWhereInput>>;
  OR?: InputMaybe<Array<WillAndAgency_DocumentWhereInput>>;
  extra?: InputMaybe<IntNullableFilter>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringFilter>;
  producers?: InputMaybe<StringFilter>;
  projectStart?: InputMaybe<CalendarDayNullableFilter>;
  textUnits?: InputMaybe<WillAndAgency_TextUnitManyRelationFilter>;
};

export type WillAndAgency_DocumentWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type WillAndAgency_Tag = {
  __typename?: 'willAndAgency_Tag';
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  textUnits?: Maybe<Array<WillAndAgency_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
};

export type WillAndAgency_TagTextUnitsArgs = {
  cursor?: InputMaybe<WillAndAgency_TextUnitWhereUniqueInput>;
  orderBy?: Array<WillAndAgency_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: WillAndAgency_TextUnitWhereInput;
};

export type WillAndAgency_TagTextUnitsCountArgs = {
  where?: WillAndAgency_TextUnitWhereInput;
};

export type WillAndAgency_TagCreateInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<WillAndAgency_TextUnitRelateToManyForCreateInput>;
};

export type WillAndAgency_TagManyRelationFilter = {
  every?: InputMaybe<WillAndAgency_TagWhereInput>;
  none?: InputMaybe<WillAndAgency_TagWhereInput>;
  some?: InputMaybe<WillAndAgency_TagWhereInput>;
};

export type WillAndAgency_TagOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  name?: InputMaybe<OrderDirection>;
};

export type WillAndAgency_TagRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<WillAndAgency_TagWhereUniqueInput>>;
  create?: InputMaybe<Array<WillAndAgency_TagCreateInput>>;
};

export type WillAndAgency_TagRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<WillAndAgency_TagWhereUniqueInput>>;
  create?: InputMaybe<Array<WillAndAgency_TagCreateInput>>;
  disconnect?: InputMaybe<Array<WillAndAgency_TagWhereUniqueInput>>;
  set?: InputMaybe<Array<WillAndAgency_TagWhereUniqueInput>>;
};

export type WillAndAgency_TagUpdateArgs = {
  data: WillAndAgency_TagUpdateInput;
  where: WillAndAgency_TagWhereUniqueInput;
};

export type WillAndAgency_TagUpdateInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<WillAndAgency_TextUnitRelateToManyForUpdateInput>;
};

export type WillAndAgency_TagWhereInput = {
  AND?: InputMaybe<Array<WillAndAgency_TagWhereInput>>;
  NOT?: InputMaybe<Array<WillAndAgency_TagWhereInput>>;
  OR?: InputMaybe<Array<WillAndAgency_TagWhereInput>>;
  id?: InputMaybe<IdFilter>;
  name?: InputMaybe<StringFilter>;
  textUnits?: InputMaybe<WillAndAgency_TextUnitManyRelationFilter>;
};

export type WillAndAgency_TagWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type WillAndAgency_TextUnit = {
  __typename?: 'willAndAgency_TextUnit';
  content?: Maybe<Scalars['String']['output']>;
  document?: Maybe<WillAndAgency_Document>;
  emotion?: Maybe<Scalars['String']['output']>;
  id: Scalars['ID']['output'];
  indexInDocument?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  tags?: Maybe<Array<WillAndAgency_Tag>>;
  tagsCount?: Maybe<Scalars['Int']['output']>;
};

export type WillAndAgency_TextUnitTagsArgs = {
  cursor?: InputMaybe<WillAndAgency_TagWhereUniqueInput>;
  orderBy?: Array<WillAndAgency_TagOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: WillAndAgency_TagWhereInput;
};

export type WillAndAgency_TextUnitTagsCountArgs = {
  where?: WillAndAgency_TagWhereInput;
};

export type WillAndAgency_TextUnitCreateInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<WillAndAgency_DocumentRelateToOneForCreateInput>;
  emotion?: InputMaybe<Scalars['String']['input']>;
  indexInDocument?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<WillAndAgency_TagRelateToManyForCreateInput>;
};

export type WillAndAgency_TextUnitManyRelationFilter = {
  every?: InputMaybe<WillAndAgency_TextUnitWhereInput>;
  none?: InputMaybe<WillAndAgency_TextUnitWhereInput>;
  some?: InputMaybe<WillAndAgency_TextUnitWhereInput>;
};

export type WillAndAgency_TextUnitOrderByInput = {
  content?: InputMaybe<OrderDirection>;
  emotion?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  indexInDocument?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
};

export type WillAndAgency_TextUnitRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<WillAndAgency_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<WillAndAgency_TextUnitCreateInput>>;
};

export type WillAndAgency_TextUnitRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<WillAndAgency_TextUnitWhereUniqueInput>>;
  create?: InputMaybe<Array<WillAndAgency_TextUnitCreateInput>>;
  disconnect?: InputMaybe<Array<WillAndAgency_TextUnitWhereUniqueInput>>;
  set?: InputMaybe<Array<WillAndAgency_TextUnitWhereUniqueInput>>;
};

export type WillAndAgency_TextUnitUpdateArgs = {
  data: WillAndAgency_TextUnitUpdateInput;
  where: WillAndAgency_TextUnitWhereUniqueInput;
};

export type WillAndAgency_TextUnitUpdateInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<WillAndAgency_DocumentRelateToOneForUpdateInput>;
  emotion?: InputMaybe<Scalars['String']['input']>;
  indexInDocument?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  tags?: InputMaybe<WillAndAgency_TagRelateToManyForUpdateInput>;
};

export type WillAndAgency_TextUnitWhereInput = {
  AND?: InputMaybe<Array<WillAndAgency_TextUnitWhereInput>>;
  NOT?: InputMaybe<Array<WillAndAgency_TextUnitWhereInput>>;
  OR?: InputMaybe<Array<WillAndAgency_TextUnitWhereInput>>;
  content?: InputMaybe<StringFilter>;
  document?: InputMaybe<WillAndAgency_DocumentWhereInput>;
  emotion?: InputMaybe<StringFilter>;
  id?: InputMaybe<IdFilter>;
  indexInDocument?: InputMaybe<StringFilter>;
  label?: InputMaybe<StringFilter>;
  tags?: InputMaybe<WillAndAgency_TagManyRelationFilter>;
};

export type WillAndAgency_TextUnitWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type DataSetsInDataTasksQueryVariables = Exact<{ [key: string]: never }>;

export type DataSetsInDataTasksQuery = {
  __typename?: 'Query';
  dataSets?: Array<{
    __typename?: 'DataSet';
    id: string;
    name?: string | null;
    slug?: string | null;
    originalData?: { __typename?: 'FileFieldOutput'; filename: string; filesize: number } | null;
  }> | null;
};

export type DataSetToImportQueryVariables = Exact<{
  where: DataSetWhereUniqueInput;
}>;

export type DataSetToImportQuery = {
  __typename?: 'Query';
  dataSet?: {
    __typename?: 'DataSet';
    name?: string | null;
    slug?: string | null;
    id: string;
    originalData?: { __typename?: 'FileFieldOutput'; filename: string; url: string } | null;
  } | null;
};

export const DataSetsInDataTasksDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'DataSetsInDataTasks' },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dataSets' },
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'originalData' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'filename' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'filesize' } },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DataSetsInDataTasksQuery, DataSetsInDataTasksQueryVariables>;
export const DataSetToImportDocument = {
  kind: 'Document',
  definitions: [
    {
      kind: 'OperationDefinition',
      operation: 'query',
      name: { kind: 'Name', value: 'DataSetToImport' },
      variableDefinitions: [
        {
          kind: 'VariableDefinition',
          variable: { kind: 'Variable', name: { kind: 'Name', value: 'where' } },
          type: {
            kind: 'NonNullType',
            type: { kind: 'NamedType', name: { kind: 'Name', value: 'DataSetWhereUniqueInput' } },
          },
        },
      ],
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          {
            kind: 'Field',
            name: { kind: 'Name', value: 'dataSet' },
            arguments: [
              {
                kind: 'Argument',
                name: { kind: 'Name', value: 'where' },
                value: { kind: 'Variable', name: { kind: 'Name', value: 'where' } },
              },
            ],
            selectionSet: {
              kind: 'SelectionSet',
              selections: [
                {
                  kind: 'Field',
                  name: { kind: 'Name', value: 'originalData' },
                  selectionSet: {
                    kind: 'SelectionSet',
                    selections: [
                      { kind: 'Field', name: { kind: 'Name', value: 'filename' } },
                      { kind: 'Field', name: { kind: 'Name', value: 'url' } },
                    ],
                  },
                },
                { kind: 'Field', name: { kind: 'Name', value: 'name' } },
                { kind: 'Field', name: { kind: 'Name', value: 'slug' } },
                { kind: 'Field', name: { kind: 'Name', value: 'id' } },
              ],
            },
          },
        ],
      },
    },
  ],
} as unknown as DocumentNode<DataSetToImportQuery, DataSetToImportQueryVariables>;
