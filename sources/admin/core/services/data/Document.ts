import { isNil } from 'lodash';

import { Collection, Document, DocumentEs, Media, WithExtraFields } from '../../types';
import AbstractDataManager from './AbstractDataManager';
import { mediaManyToManyTableNames } from './mediaManyToMany';

/**
 * Data Manager for `document`.
 */
export class DocumentManager extends AbstractDataManager<Document> {
  /**
   * Default constructor
   */
  constructor() {
    super('Document');
  }

  /**
   * ES data payload
   */
  protected async getElasticPayload(
    slug: string,
    opts?: { id?: string; skip?: number; limit?: number },
  ): Promise<DocumentEs[]> {
    const modelManyToManyField = 'Media' < this.modelName ? 'B' : 'A';
    const mediaManyToManyField = 'Media' < this.modelName ? 'A' : 'B';
    const datasetId = await this.getDataSetId(slug);

    const _documentEs = await this.postgres.sql<
      {
        _document: WithExtraFields<Document>;
        _collection: WithExtraFields<Collection>;
        _medias: WithExtraFields<Media>[];
      }[]
    >`SELECT 
        to_json(document.*) as _document, 
        to_json(_collection.*) as _collection, 
        to_json(array_agg(_medias.*)) AS _medias 
      FROM ${this.getPgName(slug)} document
        LEFT JOIN ${this.postgres.sql(`${slug}_Collection`)} _collection ON _collection.id = document.collection
        LEFT JOIN ${this.postgres.sql(mediaManyToManyTableNames['Document'].getTableName(slug))} _media ON ${this.postgres.sql(`_media.${modelManyToManyField}`)} = document.id
        LEFT JOIN ${this.postgres.sql(`${slug}_Media`)} _medias ON _medias.id = ${this.postgres.sql(`_media.${mediaManyToManyField}`)}
      ${opts?.id !== undefined ? this.postgres.sql` WHERE document.id = ${opts.id} LIMIT 1` : this.postgres.sql``}
      GROUP BY document.*, _collection.* 
      ${opts?.skip !== undefined ? this.postgres.sql`OFFSET ${opts.skip}` : this.postgres.sql``}
      ${opts?.limit !== undefined ? this.postgres.sql`LIMIT ${opts.limit}` : this.postgres.sql``}`;
    const documentEs = _documentEs.map((tu) => ({
      ...tu._document,
      collection: tu._collection,
      medias: (isNil(tu._medias) ? [] : tu._medias)
        .filter((m) => !isNil(m))
        .map((m) => ({
          ...m,
          filepath: `/data/media/${datasetId}/${m.filepath}`,
        })),
    }));

    return documentEs;
  }
}
