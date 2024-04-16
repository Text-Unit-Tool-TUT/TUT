import { IndicesCreateRequest } from '@elastic/elasticsearch/lib/api/types';

import type { Context } from '.keystone/types';
import { ElasticSearch } from '../db/Elastichsearch';
import { indexConfig } from '../../config/elastic-default-indices';

export abstract class DataManager {
  /**
   * Prisma client
   */
  protected prisma: Context['prisma'];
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
   *
   * @param context Keystone context
   */
  constructor(context: Context, elasticIndexConfig?: Omit<IndicesCreateRequest, 'index'>) {
    this.prisma = context.prisma;
    this.elastic = new ElasticSearch();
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

    // Data import
    const result = await this.prisma.$queryRawUnsafe<Array<{ id: string }>>(this.getPgQuery(slug));
    await this.elastic.bulkImport(indexName, result);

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
    const element = await this.prisma.$queryRawUnsafe<{ id: string }>(
      this.getPgQuery(slug, true),
      id
    );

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

    // Delete the doc in ES
    this.elastic.deleteDocument(this.getEsName(slug), id);
  }

  /**
   * Do a reset of the index.
   */
  async deleteAll(datasetId: string): Promise<void> {
    return this.indexAll(datasetId);
  }

  /**
   * Given a datasetId, return its slug.
   * if the dataset is not found, an error is thrown.
   *
   * @param datasetId ID of the dataset
   */
  protected async getDataSetSlug(datasetId: string): Promise<string> {
    // Retrieve the dataset
    const dataset = await this.prisma.dataSet.findUniqueOrThrow({ where: { id: datasetId } });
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

  /**
   * Return the PG SQL query for retrieving all document, or just one if unique is specified.
   */
  protected abstract getPgQuery(slug: string, unique?: boolean): string;
}
