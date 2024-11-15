/* eslint-disable */
import * as types from './graphql';
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core';

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 */
const documents = {
    "query DataSetsInDataTasks {\n    dataSets  {\n      id\n      name\n      slug\n      taskReset\n      taskCheckFormat\n      taskDataImport\n      taskEmbeddings\n      taskReductionClustering\n      taskIndexation\n      taskLogs\n      taskExport\n      originalData {\n        filename\n        filesize\n        url\n      }\n    }\n  }": types.DataSetsInDataTasksDocument,
    "\n      query DataSetImportLog($where: DataSetWhereUniqueInput!) {\n        dataSet(where: $where) {\n          extraFieldsSchema\n          taskReset\n          taskCheckFormat\n          taskDataImport\n          taskEmbeddings\n          taskReductionClustering\n          taskIndexation\n          taskLogs\n          taskExport\n        }\n      }\n    ": types.DataSetImportLogDocument,
};

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown;

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "query DataSetsInDataTasks {\n    dataSets  {\n      id\n      name\n      slug\n      taskReset\n      taskCheckFormat\n      taskDataImport\n      taskEmbeddings\n      taskReductionClustering\n      taskIndexation\n      taskLogs\n      taskExport\n      originalData {\n        filename\n        filesize\n        url\n      }\n    }\n  }"): (typeof documents)["query DataSetsInDataTasks {\n    dataSets  {\n      id\n      name\n      slug\n      taskReset\n      taskCheckFormat\n      taskDataImport\n      taskEmbeddings\n      taskReductionClustering\n      taskIndexation\n      taskLogs\n      taskExport\n      originalData {\n        filename\n        filesize\n        url\n      }\n    }\n  }"];
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(source: "\n      query DataSetImportLog($where: DataSetWhereUniqueInput!) {\n        dataSet(where: $where) {\n          extraFieldsSchema\n          taskReset\n          taskCheckFormat\n          taskDataImport\n          taskEmbeddings\n          taskReductionClustering\n          taskIndexation\n          taskLogs\n          taskExport\n        }\n      }\n    "): (typeof documents)["\n      query DataSetImportLog($where: DataSetWhereUniqueInput!) {\n        dataSet(where: $where) {\n          extraFieldsSchema\n          taskReset\n          taskCheckFormat\n          taskDataImport\n          taskEmbeddings\n          taskReductionClustering\n          taskIndexation\n          taskLogs\n          taskExport\n        }\n      }\n    "];

export function graphql(source: string) {
  return (documents as any)[source] ?? {};
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> = TDocumentNode extends DocumentNode<  infer TType,  any>  ? TType  : never;