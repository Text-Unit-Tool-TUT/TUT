import { IndicesCreateRequest } from '@elastic/elasticsearch/lib/api/types';

import { indexConfig } from '../../config/elastic-default-indices';
import { ElasticSearch } from '../db/Elastichsearch';
import { Postgres } from '../db/Postgres';
import { DataSet } from '../../types';

export abstract class AbstractDataManager<
  T extends { id: string; label: string } = { id: string; label: string },
> {
  /**
   * PG client
   */
  protected postgres: Postgres;

  /**
   * ES Client
   */
  protected elastic: ElasticSearch;

  /**
   * ES Index configuration
   */
  private elasticIndexConfig: Omit<IndicesCreateRequest, 'index'>;

  /**
   * Default constructor
   */
  constructor(elasticIndexConfig?: Omit<IndicesCreateRequest, 'index'>) {
    this.postgres = Postgres.getInstance();
    this.elastic = ElasticSearch.getInstance();
    this.elasticIndexConfig = elasticIndexConfig || indexConfig;
  }

  /**
   * Index all document in ES.
   * This function create a new index, populate it, and then change the alias.
   *
   * @param datasetId ID of the dataset
   */
  async indexAll(datasetId: string): Promise<void> {
    const slug = await this.getDataSetSlug(datasetId);

    // Create the new index
    const aliasName = this.getEsName(slug);
    const indexName = `${aliasName}_${Date.now()}`;
    await this.elastic.createIndex(indexName, this.elasticIndexConfig);

    // Data import in ES
    // Check if the pg table exist before.This can happen at dataset creation
    const tableExist = await this.postgres.isTableExist(this.getPgName(slug));
    if (tableExist) {
      const result = await this.findAll(slug);
      await this.elastic.bulkImport(indexName, result);
    }

    // Update the alias and delete previous indices
    const prevIndices = await this.elastic.createIndexAlias(aliasName, indexName);
    if (prevIndices) {
      await Promise.all(prevIndices.map((i) => this.elastic.deleteIndex(i)));
    }
  }

  /**
   * Index a unique element in ES.
   * It works for create & update.
   *
   * @param datasetId ID of the dataset
   * @param id ID of the element to index
   */
  async index(datasetId: string, id: string): Promise<void> {
    const slug = await this.getDataSetSlug(datasetId);

    // Get the data
    const element = await this.findById(slug, id);
    if (!element) throw new Error('Not found');

    // Index the data in ES
    this.elastic.indexDocument(this.getEsName(slug), element);
  }

  /**
   * Remove a unique element in ES.
   *
   * @param datasetId ID of the dataset
   * @param id ID of the document
   */
  async delete(datasetId: string, id: string): Promise<void> {
    const slug = await this.getDataSetSlug(datasetId);
    this.elastic.deleteDocument(this.getEsName(slug), id);
  }

  /**
   * Delete everything
   * - Delete the index and the alias in ES
   * - Delete PG tables
   */
  async deleteAll(dataset: DataSet): Promise<void> {
    const slug = dataset.slug;
    // delete ES index
    await this.elastic.deleteAlias(this.getEsName(slug));
    // delete table
    await this.postgres.sql`DROP TABLE IF EXISTS ${this.postgres.sql(this.getPgName(slug))}`;
  }

  /**
   * Given a datasetId, return its slug.
   * if the dataset is not found, an error is thrown.
   *
   * @param datasetId ID of the dataset
   */
  protected async getDataSetSlug(datasetId: string): Promise<string> {
    const [dataset] = await this.postgres.sql<
      DataSet[]
    >`SELECT * FROM "DataSet" WHERE id = ${datasetId} LIMIT 1`;
    if (!dataset) throw new Error('Not found');
    return dataset.slug;
  }

  /**
   * Return the ES alias name based on the slug.
   */
  protected abstract getEsName(slug: string): string;

  /**
   * Return the PG table name based on the slug.
   */
  protected abstract getPgName(slug: string): string;

  protected abstract findAll(slug: string): Promise<T[]>;
  protected abstract findById(slug: string, id: string): Promise<T>;
}
