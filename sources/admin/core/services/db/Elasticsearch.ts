import { Client } from '@elastic/elasticsearch';
import {
  BulkOperationType,
  IndicesCreateRequest,
  IndicesPutAliasRequest,
  SearchRequest,
  SearchResponse,
} from '@elastic/elasticsearch/lib/api/types';

import { config } from '../../config';

export interface BulkError {
  doc: string;
  status: number;
  error: string;
}
type BulkErrorReport = Array<BulkError>;

export class ElasticSearch {
  /**
   * Node Elastic client.
   */
  public client: Client;

  /**
   * Singleton instance
   */
  private static instance: ElasticSearch | null = null;

  /**
   * Singleton getInstance
   */
  static getInstance(): ElasticSearch {
    if (ElasticSearch.instance === null) {
      ElasticSearch.instance = new ElasticSearch();
    }
    return ElasticSearch.instance;
  }

  /**
   *  ElasticSearch default constructor.
   */
  private constructor() {
    this.client = new Client({ node: config.elasticsearch.url });
  }

  /**
   * Method to get an element in an index.
   *
   * @param index The name of the index where to find the element
   * @param id The id of the element to search
   * @param cast (optional) A function that can be used to cast an ES object to a business object
   */
  async get<T>(index: string, id: string, cast?: (e: unknown) => T): Promise<T> {
    const result = await this.client.get({ index, id });
    return cast ? cast(result._source) : (result._source as T);
  }

  /**
   * Method to search on ES.
   *
   * @param request The search request to send to ES
   * @param cast (optional) A function that can be used to cast an ES object to a business object
   */
  async search<T>(request: SearchRequest, cast?: (e: unknown) => T): Promise<SearchResponse<T>> {
    const result = await this.client.search<T>(request);
    if (cast) {
      result.hits.hits = result.hits.hits.map((hit) => {
        hit._source = cast(hit._source);
        return hit;
      });
    }
    return result;
  }

  /**
   * Create the index if it not already exists the index.
   *
   * @param {string} index The name of the index to create
   * @param config The ES index configuration
   * @returns {boolean} <code>true</code> if the index has been created, <code>false</code> otherwise.
   * @throws {Error} When an ES call failed
   */
  async createIndex(index: string, config?: Omit<IndicesCreateRequest, 'index'>): Promise<boolean> {
    // Check if the index already exists
    const exist = await this.client.indices.exists({
      index: index,
    });
    if (!exist) {
      // Creating the index
      await this.client.indices.create({
        index: index,
        body: config,
      });
      return true;
    }
    return false;
  }

  /**
   * Create (or recreate if needed) an ES index alias.
   * If the alias already exist for the index, we do nothing.
   * If the alias already exists but need to be update, we delete and recreate it and the method
   * returns the list of the previous index of the alias
   *
   * @param {string} name The name of the alias
   * @param {string} index The name of the index to alias
   * @param {object} body The config for the alias
   * @returns {string[] | null} The list of the previous index of the alias if it has been deleted, null otherwise.
   * @throws {Error} When an ES call failed
   */
  async createIndexAlias(
    name: string,
    index: string,
    body?: Omit<IndicesPutAliasRequest, 'index' | 'name'>,
  ): Promise<string[] | null> {
    let previousIndex: string[] | null = null;
    let needToBeCreated = true;

    // Search if the alias exist
    const exist = await this.client.indices.existsAlias({ name });

    // if it exist
    if (exist) {
      // Check if it's on the same index
      const alias = await this.client.indices.getAlias({ name });
      if (Object.keys(alias).includes(index)) {
        needToBeCreated = false;
      } else {
        await Promise.all(
          Object.keys(alias).map((i) => this.client.indices.deleteAlias({ index: i, name })),
        );
        previousIndex = Object.keys(alias);
      }
    }

    // Create the alias
    if (needToBeCreated) {
      await this.client.indices.putAlias({ index, name, body });
    }

    return previousIndex;
  }

  /**
   * Delete an ES index.
   *
   * @param {string} index The name of the index to delete
   * @returns {boolean} <code>true</code> if the index was found and deleted, <code>false</code> otherwise.
   * @throws {Error} When an ES call failed
   */
  async deleteIndex(index: string): Promise<boolean> {
    const exist = await this.client.indices.exists({
      index: index,
    });
    if (exist) {
      await this.client.indices.delete({
        index: index,
        allow_no_indices: true,
      });
      return true;
    }
    return false;
  }

  /**
   * Delete an ES alias and its relative indices.
   *
   * @param {string} index The name of the alias to delete
   * @returns {boolean} <code>true</code> if the index was found and deleted, <code>false</code> otherwise.
   * @throws {Error} When an ES call failed
   */
  async deleteAlias(name: string): Promise<boolean> {
    // Search if the alias exist
    const exist = await this.client.indices.existsAlias({ name });

    // if it exist
    if (exist) {
      // Check if it's on the same index
      const alias = await this.client.indices.getAlias({ name });
      await Promise.all(
        Object.keys(alias).map((i) => {
          return this.client.indices
            .deleteAlias({ index: i, name })
            .then(() => this.client.indices.delete({ index: i }));
        }),
      );

      return true;
    }

    return false;
  }

  /**
   * Make a bulk import.
   *
   * @param {string} index The index where to import the data
   * @param {Array<object>} the data to import
   */
  async bulkImport<T extends { id: string }>(
    index: string,
    data: Array<T>,
  ): Promise<BulkErrorReport> {
    const report: BulkErrorReport = [];

    console.log(`ES Bulk import on index ${index} with ${data.length} documents`);
    const body = data.flatMap((doc) => [{ index: { _index: index, _id: doc.id } }, doc]);

    const response = await this.client.bulk({
      refresh: true,
      body,
    });

    if (response.errors) {
      // The items array has the same order of the dataset we just indexed.
      // The presence of the `error` key indicates that the operation
      // that we did for the document has failed.
      response.items.forEach((action) => {
        const operation = Object.keys(action)[0] as BulkOperationType;
        if (action[operation]?.error) {
          report.push({
            // If the status is 429 it means that you can retry the document,
            // otherwise it's very likely a mapping error, and you should
            // fix the document before to try it again.
            doc: action[operation]?._id || 'unknown',
            status: action[operation]?.status || -1,
            error: JSON.stringify(action[operation]?.error),
          });
        }
      });
    }

    return report;
  }

  /**
   * Index a document in the specified ES index.
   */
  async indexDocument<ES extends { id: string }>(index: string, document: ES): Promise<void> {
    await this.client.index({ index, id: document.id, document });
  }

  /**
   * Delete a document in the specified ES index.
   */
  async deleteDocument(index: string, id: string): Promise<void> {
    if (await this.client.exists({ index, id })) await this.client.delete({ index, id });
  }
}
