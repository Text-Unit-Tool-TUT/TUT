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
  CalendarDay: { input: any; output: any; }
  DateTime: { input: any; output: any; }
  /** The `JSON` scalar type represents JSON values as specified by [ECMA-404](http://www.ecma-international.org/publications/files/ECMA-ST/ECMA-404.pdf). */
  JSON: { input: any; output: any; }
  /** The `Upload` scalar type represents a file upload. */
  Upload: { input: any; output: any; }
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
  extraFieldsSchema?: Maybe<Scalars['JSON']['output']>;
  id: Scalars['ID']['output'];
  importLog?: Maybe<Scalars['JSON']['output']>;
  name?: Maybe<Scalars['String']['output']>;
  originalData?: Maybe<FileFieldOutput>;
  slug?: Maybe<Scalars['String']['output']>;
  status?: Maybe<DataSetStatusType>;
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
  extraFieldsSchema?: InputMaybe<Scalars['JSON']['input']>;
  importLog?: InputMaybe<Scalars['JSON']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  originalData?: InputMaybe<FileFieldInput>;
  slug?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<DataSetStatusType>;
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

export enum DataSetStatusType {
  Empty = 'empty',
  InsertTodo = 'insert_todo',
  Ready = 'ready'
}

export type DataSetStatusTypeNullableFilter = {
  equals?: InputMaybe<DataSetStatusType>;
  in?: InputMaybe<Array<DataSetStatusType>>;
  not?: InputMaybe<DataSetStatusTypeNullableFilter>;
  notIn?: InputMaybe<Array<DataSetStatusType>>;
};

export type DataSetUpdateArgs = {
  data: DataSetUpdateInput;
  where: DataSetWhereUniqueInput;
};

export type DataSetUpdateInput = {
  extraFieldsSchema?: InputMaybe<Scalars['JSON']['input']>;
  importLog?: InputMaybe<Scalars['JSON']['input']>;
  name?: InputMaybe<Scalars['String']['input']>;
  originalData?: InputMaybe<FileFieldInput>;
  slug?: InputMaybe<Scalars['String']['input']>;
  status?: InputMaybe<DataSetStatusType>;
  users?: InputMaybe<UserRelateToManyForUpdateInput>;
};

export type DataSetWhereInput = {
  AND?: InputMaybe<Array<DataSetWhereInput>>;
  NOT?: InputMaybe<Array<DataSetWhereInput>>;
  OR?: InputMaybe<Array<DataSetWhereInput>>;
  id?: InputMaybe<IdFilter>;
  name?: InputMaybe<StringFilter>;
  slug?: InputMaybe<StringFilter>;
  status?: InputMaybe<DataSetStatusTypeNullableFilter>;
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
  createTestDocuments?: Maybe<Array<Maybe<Test_Document>>>;
  createTestTags?: Maybe<Array<Maybe<Test_Tag>>>;
  createTestTextUnits?: Maybe<Array<Maybe<Test_TextUnit>>>;
  createUser?: Maybe<User>;
  createUsers?: Maybe<Array<Maybe<User>>>;
  createtest_Document?: Maybe<Test_Document>;
  createtest_Tag?: Maybe<Test_Tag>;
  createtest_TextUnit?: Maybe<Test_TextUnit>;
  deleteDataSet?: Maybe<DataSet>;
  deleteDataSets?: Maybe<Array<Maybe<DataSet>>>;
  deleteTestDocuments?: Maybe<Array<Maybe<Test_Document>>>;
  deleteTestTags?: Maybe<Array<Maybe<Test_Tag>>>;
  deleteTestTextUnits?: Maybe<Array<Maybe<Test_TextUnit>>>;
  deleteUser?: Maybe<User>;
  deleteUsers?: Maybe<Array<Maybe<User>>>;
  deletetest_Document?: Maybe<Test_Document>;
  deletetest_Tag?: Maybe<Test_Tag>;
  deletetest_TextUnit?: Maybe<Test_TextUnit>;
  endSession: Scalars['Boolean']['output'];
  updateDataSet?: Maybe<DataSet>;
  updateDataSets?: Maybe<Array<Maybe<DataSet>>>;
  updateTestDocuments?: Maybe<Array<Maybe<Test_Document>>>;
  updateTestTags?: Maybe<Array<Maybe<Test_Tag>>>;
  updateTestTextUnits?: Maybe<Array<Maybe<Test_TextUnit>>>;
  updateUser?: Maybe<User>;
  updateUsers?: Maybe<Array<Maybe<User>>>;
  updatetest_Document?: Maybe<Test_Document>;
  updatetest_Tag?: Maybe<Test_Tag>;
  updatetest_TextUnit?: Maybe<Test_TextUnit>;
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


export type MutationCreateTestDocumentsArgs = {
  data: Array<Test_DocumentCreateInput>;
};


export type MutationCreateTestTagsArgs = {
  data: Array<Test_TagCreateInput>;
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


export type MutationCreatetest_DocumentArgs = {
  data: Test_DocumentCreateInput;
};


export type MutationCreatetest_TagArgs = {
  data: Test_TagCreateInput;
};


export type MutationCreatetest_TextUnitArgs = {
  data: Test_TextUnitCreateInput;
};


export type MutationDeleteDataSetArgs = {
  where: DataSetWhereUniqueInput;
};


export type MutationDeleteDataSetsArgs = {
  where: Array<DataSetWhereUniqueInput>;
};


export type MutationDeleteTestDocumentsArgs = {
  where: Array<Test_DocumentWhereUniqueInput>;
};


export type MutationDeleteTestTagsArgs = {
  where: Array<Test_TagWhereUniqueInput>;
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


export type MutationDeletetest_DocumentArgs = {
  where: Test_DocumentWhereUniqueInput;
};


export type MutationDeletetest_TagArgs = {
  where: Test_TagWhereUniqueInput;
};


export type MutationDeletetest_TextUnitArgs = {
  where: Test_TextUnitWhereUniqueInput;
};


export type MutationUpdateDataSetArgs = {
  data: DataSetUpdateInput;
  where: DataSetWhereUniqueInput;
};


export type MutationUpdateDataSetsArgs = {
  data: Array<DataSetUpdateArgs>;
};


export type MutationUpdateTestDocumentsArgs = {
  data: Array<Test_DocumentUpdateArgs>;
};


export type MutationUpdateTestTagsArgs = {
  data: Array<Test_TagUpdateArgs>;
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


export type MutationUpdatetest_DocumentArgs = {
  data: Test_DocumentUpdateInput;
  where: Test_DocumentWhereUniqueInput;
};


export type MutationUpdatetest_TagArgs = {
  data: Test_TagUpdateInput;
  where: Test_TagWhereUniqueInput;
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
  dataSet?: Maybe<DataSet>;
  dataSets?: Maybe<Array<DataSet>>;
  dataSetsCount?: Maybe<Scalars['Int']['output']>;
  keystone: KeystoneMeta;
  testDocuments?: Maybe<Array<Test_Document>>;
  testDocumentsCount?: Maybe<Scalars['Int']['output']>;
  testTags?: Maybe<Array<Test_Tag>>;
  testTagsCount?: Maybe<Scalars['Int']['output']>;
  testTextUnits?: Maybe<Array<Test_TextUnit>>;
  testTextUnitsCount?: Maybe<Scalars['Int']['output']>;
  test_Document?: Maybe<Test_Document>;
  test_Tag?: Maybe<Test_Tag>;
  test_TextUnit?: Maybe<Test_TextUnit>;
  user?: Maybe<User>;
  users?: Maybe<Array<User>>;
  usersCount?: Maybe<Scalars['Int']['output']>;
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


export type QueryTestTagsArgs = {
  cursor?: InputMaybe<Test_TagWhereUniqueInput>;
  orderBy?: Array<Test_TagOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_TagWhereInput;
};


export type QueryTestTagsCountArgs = {
  where?: Test_TagWhereInput;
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


export type QueryTest_DocumentArgs = {
  where: Test_DocumentWhereUniqueInput;
};


export type QueryTest_TagArgs = {
  where: Test_TagWhereUniqueInput;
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

export type Test_Document = {
  __typename?: 'test_Document';
  id: Scalars['ID']['output'];
  label?: Maybe<Scalars['String']['output']>;
  project_start?: Maybe<Scalars['CalendarDay']['output']>;
  textUnits?: Maybe<Array<Test_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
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
  label?: InputMaybe<Scalars['String']['input']>;
  project_start?: InputMaybe<Scalars['CalendarDay']['input']>;
  textUnits?: InputMaybe<Test_TextUnitRelateToManyForCreateInput>;
};

export type Test_DocumentOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  project_start?: InputMaybe<OrderDirection>;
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
  label?: InputMaybe<Scalars['String']['input']>;
  project_start?: InputMaybe<Scalars['CalendarDay']['input']>;
  textUnits?: InputMaybe<Test_TextUnitRelateToManyForUpdateInput>;
};

export type Test_DocumentWhereInput = {
  AND?: InputMaybe<Array<Test_DocumentWhereInput>>;
  NOT?: InputMaybe<Array<Test_DocumentWhereInput>>;
  OR?: InputMaybe<Array<Test_DocumentWhereInput>>;
  id?: InputMaybe<IdFilter>;
  label?: InputMaybe<StringFilter>;
  project_start?: InputMaybe<CalendarDayNullableFilter>;
  textUnits?: InputMaybe<Test_TextUnitManyRelationFilter>;
};

export type Test_DocumentWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Test_Tag = {
  __typename?: 'test_Tag';
  id: Scalars['ID']['output'];
  name?: Maybe<Scalars['String']['output']>;
  textUnits?: Maybe<Array<Test_TextUnit>>;
  textUnitsCount?: Maybe<Scalars['Int']['output']>;
};


export type Test_TagTextUnitsArgs = {
  cursor?: InputMaybe<Test_TextUnitWhereUniqueInput>;
  orderBy?: Array<Test_TextUnitOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_TextUnitWhereInput;
};


export type Test_TagTextUnitsCountArgs = {
  where?: Test_TextUnitWhereInput;
};

export type Test_TagCreateInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<Test_TextUnitRelateToManyForCreateInput>;
};

export type Test_TagManyRelationFilter = {
  every?: InputMaybe<Test_TagWhereInput>;
  none?: InputMaybe<Test_TagWhereInput>;
  some?: InputMaybe<Test_TagWhereInput>;
};

export type Test_TagOrderByInput = {
  id?: InputMaybe<OrderDirection>;
  name?: InputMaybe<OrderDirection>;
};

export type Test_TagRelateToManyForCreateInput = {
  connect?: InputMaybe<Array<Test_TagWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_TagCreateInput>>;
};

export type Test_TagRelateToManyForUpdateInput = {
  connect?: InputMaybe<Array<Test_TagWhereUniqueInput>>;
  create?: InputMaybe<Array<Test_TagCreateInput>>;
  disconnect?: InputMaybe<Array<Test_TagWhereUniqueInput>>;
  set?: InputMaybe<Array<Test_TagWhereUniqueInput>>;
};

export type Test_TagUpdateArgs = {
  data: Test_TagUpdateInput;
  where: Test_TagWhereUniqueInput;
};

export type Test_TagUpdateInput = {
  name?: InputMaybe<Scalars['String']['input']>;
  textUnits?: InputMaybe<Test_TextUnitRelateToManyForUpdateInput>;
};

export type Test_TagWhereInput = {
  AND?: InputMaybe<Array<Test_TagWhereInput>>;
  NOT?: InputMaybe<Array<Test_TagWhereInput>>;
  OR?: InputMaybe<Array<Test_TagWhereInput>>;
  id?: InputMaybe<IdFilter>;
  name?: InputMaybe<StringFilter>;
  textUnits?: InputMaybe<Test_TextUnitManyRelationFilter>;
};

export type Test_TagWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type Test_TextUnit = {
  __typename?: 'test_TextUnit';
  content?: Maybe<Scalars['String']['output']>;
  document?: Maybe<Test_Document>;
  id: Scalars['ID']['output'];
  indexInDocument?: Maybe<Scalars['String']['output']>;
  label?: Maybe<Scalars['String']['output']>;
  nb?: Maybe<Scalars['Int']['output']>;
  tags?: Maybe<Array<Test_Tag>>;
  tagsCount?: Maybe<Scalars['Int']['output']>;
  test?: Maybe<Scalars['String']['output']>;
};


export type Test_TextUnitTagsArgs = {
  cursor?: InputMaybe<Test_TagWhereUniqueInput>;
  orderBy?: Array<Test_TagOrderByInput>;
  skip?: Scalars['Int']['input'];
  take?: InputMaybe<Scalars['Int']['input']>;
  where?: Test_TagWhereInput;
};


export type Test_TextUnitTagsCountArgs = {
  where?: Test_TagWhereInput;
};

export type Test_TextUnitCreateInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Test_DocumentRelateToOneForCreateInput>;
  indexInDocument?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  nb?: InputMaybe<Scalars['Int']['input']>;
  tags?: InputMaybe<Test_TagRelateToManyForCreateInput>;
  test?: InputMaybe<Scalars['String']['input']>;
};

export type Test_TextUnitManyRelationFilter = {
  every?: InputMaybe<Test_TextUnitWhereInput>;
  none?: InputMaybe<Test_TextUnitWhereInput>;
  some?: InputMaybe<Test_TextUnitWhereInput>;
};

export type Test_TextUnitOrderByInput = {
  content?: InputMaybe<OrderDirection>;
  id?: InputMaybe<OrderDirection>;
  indexInDocument?: InputMaybe<OrderDirection>;
  label?: InputMaybe<OrderDirection>;
  nb?: InputMaybe<OrderDirection>;
  test?: InputMaybe<OrderDirection>;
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

export type Test_TextUnitUpdateArgs = {
  data: Test_TextUnitUpdateInput;
  where: Test_TextUnitWhereUniqueInput;
};

export type Test_TextUnitUpdateInput = {
  content?: InputMaybe<Scalars['String']['input']>;
  document?: InputMaybe<Test_DocumentRelateToOneForUpdateInput>;
  indexInDocument?: InputMaybe<Scalars['String']['input']>;
  label?: InputMaybe<Scalars['String']['input']>;
  nb?: InputMaybe<Scalars['Int']['input']>;
  tags?: InputMaybe<Test_TagRelateToManyForUpdateInput>;
  test?: InputMaybe<Scalars['String']['input']>;
};

export type Test_TextUnitWhereInput = {
  AND?: InputMaybe<Array<Test_TextUnitWhereInput>>;
  NOT?: InputMaybe<Array<Test_TextUnitWhereInput>>;
  OR?: InputMaybe<Array<Test_TextUnitWhereInput>>;
  content?: InputMaybe<StringFilter>;
  document?: InputMaybe<Test_DocumentWhereInput>;
  id?: InputMaybe<IdFilter>;
  indexInDocument?: InputMaybe<StringFilter>;
  label?: InputMaybe<StringFilter>;
  nb?: InputMaybe<IntNullableFilter>;
  tags?: InputMaybe<Test_TagManyRelationFilter>;
  test?: InputMaybe<StringNullableFilter>;
};

export type Test_TextUnitWhereUniqueInput = {
  id?: InputMaybe<Scalars['ID']['input']>;
};

export type DataSetsInDataTasksQueryVariables = Exact<{ [key: string]: never; }>;


export type DataSetsInDataTasksQuery = { __typename?: 'Query', dataSets?: Array<{ __typename?: 'DataSet', id: string, name?: string | null, slug?: string | null, originalData?: { __typename?: 'FileFieldOutput', filename: string, filesize: number } | null }> | null };

export type DataSetImportLogQueryVariables = Exact<{
  where: DataSetWhereUniqueInput;
}>;


export type DataSetImportLogQuery = { __typename?: 'Query', dataSet?: { __typename?: 'DataSet', importLog?: any | null } | null };


export const DataSetsInDataTasksDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DataSetsInDataTasks"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dataSets"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}},{"kind":"Field","name":{"kind":"Name","value":"originalData"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"filename"}},{"kind":"Field","name":{"kind":"Name","value":"filesize"}}]}}]}}]}}]} as unknown as DocumentNode<DataSetsInDataTasksQuery, DataSetsInDataTasksQueryVariables>;
export const DataSetImportLogDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"DataSetImportLog"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"where"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"DataSetWhereUniqueInput"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"dataSet"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"where"},"value":{"kind":"Variable","name":{"kind":"Name","value":"where"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"importLog"}}]}}]}}]} as unknown as DocumentNode<DataSetImportLogQuery, DataSetImportLogQueryVariables>;