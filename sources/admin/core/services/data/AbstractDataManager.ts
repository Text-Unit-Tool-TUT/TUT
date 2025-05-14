import { merge, omit } from 'lodash';

import { config } from '../../config';
import { defaultIndexConfig } from '../../config/elastic-default-indices';
import { DataSet, Media, ModelNameType, ProcessedDataTypes } from '../../types';
import { type BulkError, ElasticSearch } from '../db/Elasticsearch';
import { Postgres } from '../db/Postgres';
import { getModelESMappings } from './elasticMappings';
import { mediaManyToManyTableNames } from './mediaManyToMany';

abstract class AbstractDataManager<
  T extends { id: string; label?: string } = { id: string; label?: string },
  ES extends { id: string; label?: string } = T,
> {
  /**
   * Model name
   */
  protected modelName: ModelNameType;

  /**
   * PG client
   */
  protected postgres: Postgres;

  /**
   * ES Client
   */
  protected elastic: ElasticSearch;

  /**
   * Default constructor
   */
  constructor(modelName: ModelNameType) {
    this.modelName = modelName;
    this.postgres = Postgres.getInstance();
    this.elastic = ElasticSearch.getInstance();
  }

  /**
   * Index all document in ES.
   * This function create a new index, populate it, and then change the alias.
   *
   * @param slug Slug of the dataset
   */
  async indexAll(slug: string, progressCallback?: (msg: string) => Promise<void>): Promise<void> {
    const datasetId = await this.getDataSetId(slug);
    // Create the new index
    const aliasName = this.getEsName(slug);
    const indexName = `${aliasName}_${Date.now()}`;
    const switchToNewIndex = async () => {
      // Update the alias and delete previous indices
      const prevIndices = await this.elastic.createIndexAlias(aliasName, indexName);
      if (prevIndices) {
        await Promise.all(prevIndices.map((i) => this.elastic.deleteIndex(i)));
      }
    };

    // Create the index
    const esConfig = await getModelESMappings(datasetId, this.modelName);
    await this.elastic.createIndex(indexName, merge(defaultIndexConfig, esConfig));

    // Data import in ES
    // Check if the pg table exist before.This can happen at dataset creation
    const tableExist = await this.postgres.isTableExist(this.getPgName(slug));
    if (tableExist) {
      let page = 0;
      let hasMore = true;
      let errors: BulkError[] = [];
      while (hasMore) {
        // Retrieve next data
        const result: ES[] = await this.getElasticPayload(slug, {
          skip: page * config.elasticsearch.batchSize,
          limit: config.elasticsearch.batchSize,
        });

        if (result.length > 0) {
          // Import it in ES
          const report = await this.elastic.bulkImport<ES>(indexName, result);
          errors = [...errors, ...report];
        }

        progressCallback?.(
          `Indexing ${this.modelName}... ${page * config.elasticsearch.batchSize}`,
        );

        // Prepare next step
        page += 1;
        hasMore = result.length === config.elasticsearch.batchSize;
      }

      await switchToNewIndex();

      if (errors.length > 0) throw new Error(JSON.stringify(errors, null, 2));
    }
  }

  /**
   * Index a unique element in ES.
   * It works for create & update.
   *
   * @param slug Slug of the dataset
   * @param id ID of the element to index
   */
  async index(slug: string, id: string): Promise<void> {
    // Get the data
    const [element] = await this.getElasticPayload(slug, { id });
    if (!element) throw new Error('Not found');

    // Index the data in ES
    this.elastic.indexDocument<ES>(this.getEsName(slug), element);
  }

  /**
   * Remove a unique element in ES.
   *
   * @param slug Slug of the dataset
   * @param id ID of the document
   */
  async delete(slug: string, id: string): Promise<void> {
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
    await this.postgres.sql`DROP TABLE IF EXISTS ${this.getPgName(slug)} CASCADE`;
  }

  /**
   * Return the PG table name based on the slug.
   */
  getPgName(slug: string) {
    return this.postgres.sql(`${slug}_${this.modelName}`);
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
   * Given a dataset slug, return its ID.
   * if the dataset is not found, an error is thrown.
   *
   * @param slug Slug of the dataset
   */
  protected async getDataSetId(slug: string): Promise<string> {
    const [dataset] = await this.postgres.sql<
      DataSet[]
    >`SELECT * FROM "DataSet" WHERE slug = ${slug} LIMIT 1`;
    if (!dataset) throw new Error('Not found');
    return dataset.id;
  }

  /**
   * Return the ES alias name based on the slug.
   */
  protected getEsName(slug: string): string {
    return `tut_${slug}_${this.modelName.toLowerCase()}`;
  }

  /**
   * Return the Keystone/prisma table name based on the slug.
   */
  public getKeystoneName(slug: string) {
    return `${slug}_${this.modelName}`;
  }

  /**
   * Find all element of the dataset
   */
  protected async findAll(slug: string): Promise<T[]> {
    return await this.postgres.sql<T[]>`SELECT * FROM ${this.getPgName(slug)}`;
  }

  /**
   * Find a specific element by its ID in the dataset
   */
  protected async findById(slug: string, id: string): Promise<T> {
    const [element] = await this.postgres.sql<
      T[]
    >`SELECT * FROM ${this.getPgName(slug)} WHERE id = ${id} LIMIT 1`;
    if (!element) throw new Error('Not found');
    return element;
  }

  /**
   * ES data payload
   */
  protected getElasticPayload(
    slug: string,
    opts?: { id?: string; skip?: number; limit?: number },
  ): Promise<ES[]> {
    // by default return the postgres version
    return this.postgres.sql<ES[]>`SELECT 
      * 
      FROM ${this.getPgName(slug)} 
      ${opts?.id !== undefined ? this.postgres.sql`WHERE id = ${opts.id}` : this.postgres.sql``}
      ${opts?.skip !== undefined ? this.postgres.sql`OFFSET ${opts.skip}` : this.postgres.sql``}
      ${opts?.limit !== undefined ? this.postgres.sql`LIMIT ${opts.limit}` : this.postgres.sql``}
      `;
  }

  /**
   * Insert Media to Model
   */
  protected async addMediaTo(slug: string, mediaId: string | number, modelId: string | number) {
    // Keystone/prisma implicit manytomany tables use a structure defined by alphabetic order or linked table names
    // A field refers to the lower table name in alphabetic order
    // B field refers to the later table name in alphabetic order
    if (this.modelName !== 'Media') {
      const many2manyDef = mediaManyToManyTableNames[this.modelName];
      const A = 'Media' < this.modelName ? mediaId : modelId;
      const B = 'Media' < this.modelName ? modelId : mediaId;

      const r = await this.postgres.sql`
          INSERT INTO ${this.postgres.sql(many2manyDef.getTableName(slug))} ${this.postgres.sql({ A, B })}
          ON CONFLICT ("A", "B") 
            DO NOTHING`;
      return r;
    }
    throw new Error('Cant add Media to itself');
  }

  /**
   * Get Medias of Model
   */
  protected async getMedias(slug: string, modelId: string | number) {
    // Keystone/prisma implicit manytomany tables use a structure defined by alphabetic order or linked table names
    // A field refers to the lower table name in alphabetic order
    // B field refers to the later table name in alphabetic order
    if (this.modelName !== 'Media') {
      const many2manyDef = mediaManyToManyTableNames[this.modelName];
      const modelManyToManyField = 'Media' < this.modelName ? 'B' : 'A';
      const mediaManyToManyField = 'Media' < this.modelName ? 'A' : 'B';

      const medias = await this.postgres.sql<
        Media[]
      >`SELECT media.* FROM ${this.postgres.sql(many2manyDef.getTableName(slug))}
        LEFT JOIN ${this.postgres.sql(`${slug}_Media`)} media ON media.id = ${this.postgres.sql(mediaManyToManyField)}
        WHERE
        ${this.postgres.sql(modelManyToManyField)} = ${modelId}`;
      return medias;
    }
    throw new Error('Cant add Media to itself');
  }

  /**
   * Insert one row
   */
  public async insertOne(slug: string, data: Record<string, ProcessedDataTypes>) {
    const r = await this.postgres.sql`
        INSERT INTO ${this.getPgName(slug)} ${this.postgres.sql(omit(data, ['medias']))}
        ON CONFLICT ("id")
          DO UPDATE SET ${this.postgres.sql(data, Object.keys(omit(data, ['id', 'medias'])))}`;

    // handle many to many with Media table
    if (this.modelName !== 'Media' && data.medias && Array.isArray(data.medias)) {
      await Promise.all(
        data.medias.map(async (mediaId) => {
          return await this.addMediaTo(slug, mediaId, data.id as string | number);
        }),
      );
    }

    return r;
  }

  /**
   * Update one row
   */
  public async updateOne(slug: string, id: string, data: Record<string, ProcessedDataTypes>) {
    const r = await this.postgres.sql`
        UPDATE ${this.getPgName(slug)} 
        SET ${this.postgres.sql(data, Object.keys(omit(data, ['id'])))}
        WHERE id = ${id}`;
    return r;
  }
}

export default AbstractDataManager;
