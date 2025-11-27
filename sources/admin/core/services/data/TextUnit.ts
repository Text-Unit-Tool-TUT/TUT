import { isNil, omit } from 'lodash';

import { config } from '../../../core/config';
import {
  Collection,
  Document,
  type LlamaTextNode,
  Media,
  Source,
  TextUnit,
  TextUnitEs,
  WithExtraFields,
} from '../../types';
import type { BulkError } from '../db/Elasticsearch';
import AbstractDataManager from './AbstractDataManager';
import { mediaManyToManyTableNames } from './mediaManyToMany';

/**
 * Data Manager for `TextUnit`.
 */
export class TextUnitManager extends AbstractDataManager<TextUnit, TextUnitEs> {
  /**
   * Default constructor
   */
  constructor() {
    // extend mapping with extraField
    super('TextUnit');
  }

  async indexAll(slug: string, progressCallback?: (msg: string) => Promise<void>): Promise<void> {
    // Index TU as usual
    super.indexAll(slug, progressCallback);

    // Create index for nodes vector
    const aliasName = `${this.getEsName(slug)}_nodes_vector`;
    const indexName = `${aliasName}_${Date.now()}`;
    const switchToNewIndex = async () => {
      // Update the alias and delete previous indices
      const prevIndices = await this.elastic.createIndexAlias(aliasName, indexName);
      if (prevIndices) {
        await Promise.all(prevIndices.map((i) => this.elastic.deleteIndex(i)));
      }
    };

    // Create the index
    // const esConfig = await getModelESMappings(datasetId, this.modelName);
    await this.elastic.createIndex(indexName); //merge(defaultIndexConfig, esConfig));

    // Data import in ES
    // Check if the pg table exist before.This can happen at dataset creation
    const tableExist = await this.postgres.isTableExist(this.getPgName(slug));
    if (tableExist) {
      let page = 0;
      let hasMore = true;
      let errors: BulkError[] = [];
      while (hasMore) {
        // Retrieve next data
        const result = await this.getElasticPayloadForVectors(slug, {
          skip: page * config.elasticsearch.batchSize,
          limit: config.elasticsearch.batchSize,
        });

        if (result.length > 0) {
          // Import it in ES
          const report = await this.elastic.bulkImport<LlamaTextNode>(indexName, result);
          errors = [...errors, ...report];
        }

        progressCallback?.(
          `Indexing ${this.modelName} vectors... ${page * config.elasticsearch.batchSize}`,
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
   * ES data payload
   * @param slug Slug of the dataset
   * @param id ID of the textunit to index. If not specify, we index everything
   */
  protected async getElasticPayload(
    slug: string,
    opts?: { id?: string; skip?: number; limit?: number },
  ): Promise<TextUnitEs[]> {
    const modelManyToManyField = 'Media' < this.modelName ? 'B' : 'A';
    const mediaManyToManyField = 'Media' < this.modelName ? 'A' : 'B';

    const datasetId = await this.getDataSetId(slug);

    const _textUnitsEs = await this.postgres.sql<
      {
        _textunit: WithExtraFields<TextUnit>;
        _document: WithExtraFields<Document>;
        _source: WithExtraFields<Source>;
        _collection: WithExtraFields<Collection>;
        _parent?: WithExtraFields<TextUnit>;
        _medias: WithExtraFields<Media>[] | null;
      }[]
    >`SELECT 
        to_json(textunit.*) as _textunit, 
        to_json(_document.*) as _document,  
        to_json(_source.*) as _source, 
        to_json(_collection.*) as _collection, 
        to_json(_parent.*) AS _parent, 
        to_json(array_agg(_medias.*)) AS _medias 
      FROM ${this.getPgName(slug)} textunit
        LEFT JOIN ${this.postgres.sql(`${slug}_Document`)} _document ON _document.id = textunit.document
        LEFT JOIN ${this.postgres.sql(`${slug}_Source`)} _source ON _source.id = textunit.source
        LEFT JOIN ${this.postgres.sql(`${slug}_Collection`)} _collection ON _collection.id = _document.collection
        LEFT JOIN ${this.getPgName(slug)} _parent ON _parent.id = textunit.parent
        LEFT JOIN ${this.postgres.sql(mediaManyToManyTableNames['TextUnit'].getTableName(slug))} _media ON ${this.postgres.sql(`_media.${modelManyToManyField}`)} = textunit.id
        LEFT JOIN ${this.postgres.sql(`${slug}_Media`)} _medias ON _medias.id = ${this.postgres.sql(`_media.${mediaManyToManyField}`)}
    
      ${opts?.id !== undefined ? this.postgres.sql` WHERE textunit.id = ${opts.id}` : this.postgres.sql``}
      GROUP BY textunit.*, _document.*, _source.*, _collection.*, _parent.* 
      ${opts?.skip !== undefined ? this.postgres.sql`OFFSET ${opts.skip}` : this.postgres.sql``}
      ${opts?.limit !== undefined ? this.postgres.sql`LIMIT ${opts.limit}` : this.postgres.sql``}`;

    const textUnitEs = _textUnitsEs.map((tu) => {
      return {
        ...omit(tu._textunit, ['vector_nodes']),
        // replace FK id by the join results
        document: tu._document,
        source: tu._source,
        collection: tu._collection,
        parent: omit(tu._parent, ['vector_nodes']),
        medias: (isNil(tu._medias) ? [] : tu._medias)
          .filter((m) => !isNil(m))
          .map((m) => ({
            ...m,
            filepath: `/data/media/${datasetId}/${m.filepath}`,
          })),
      };
    });
    return textUnitEs;
  }

  /**
   * ES data payload for vectors
   * @param slug Slug of the dataset
   * @param id ID of the textunit to index. If not specify, we index everything
   */
  protected async getElasticPayloadForVectors(
    slug: string,
    opts?: { id?: string; skip?: number; limit?: number },
  ): Promise<LlamaTextNode[]> {
    const rowsOfVectors = await this.postgres.sql<{ vectors: LlamaTextNode[] }[]>`
      SELECT to_json(textunit.vector_nodes) as vectors FROM ${this.getPgName(slug)} textunit
      ${opts?.id !== undefined ? this.postgres.sql` WHERE textunit.id = ${opts.id}` : this.postgres.sql``}
      ${opts?.skip !== undefined ? this.postgres.sql`OFFSET ${opts.skip}` : this.postgres.sql``}
      ${opts?.limit !== undefined ? this.postgres.sql`LIMIT ${opts.limit}` : this.postgres.sql``}`;

    return rowsOfVectors.flatMap((row) => row.vectors);
  }

  async partOfSameDocument(slug: string, ids: string[]): Promise<boolean> {
    const result = await this.postgres.sql<{ parent: string; count: number }[]>`
      SELECT document, count(*) as count FROM ${this.getPgName(slug)} WHERE id in ${this.postgres.sql(ids)} GROUP BY document
    `;
    return result.length === 1;
  }

  /**
   * Clean the embeddings
   */
  async cleanEmbeddings(slug: string) {
    await this.postgres.sql`UPDATE ${this.getPgName(slug)} SET vector = NULL`;
  }
}
