import { isNil } from 'lodash';

import { Collection, CollectionEs, Media, WithExtraFields } from '../../types';
import AbstractDataManager from './AbstractDataManager';
import { mediaManyToManyTableNames } from './mediaManyToMany';

/**
 * Data Manager for `Collection`.
 */
export class CollectionManager extends AbstractDataManager<Collection> {
  /**
   * Default constructor
   */
  constructor() {
    super('Collection');
  }

  /**
   * ES data payload
   */
  protected async getElasticPayload(
    slug: string,
    opts?: { id?: string; skip?: number; limit?: number },
  ): Promise<CollectionEs[]> {
    const modelManyToManyField = 'Media' < this.modelName ? 'B' : 'A';
    const mediaManyToManyField = 'Media' < this.modelName ? 'A' : 'B';
    const datasetId = await this.getDataSetId(slug);

    const _collectionEs = await this.postgres.sql<
      {
        _collection: WithExtraFields<Collection>;
        _medias: WithExtraFields<Media>[];
      }[]
    >`SELECT 
        to_json(collection.*) as _collection, 
        to_json(array_agg(_medias.*)) AS _medias 
      FROM ${this.getPgName(slug)} collection
        LEFT JOIN ${this.postgres.sql(mediaManyToManyTableNames['Collection'].getTableName(slug))} _media ON ${this.postgres.sql(`_media.${modelManyToManyField}`)} = collection.id
        LEFT JOIN ${this.postgres.sql(`${slug}_Media`)} _medias ON _medias.id = ${this.postgres.sql(`_media.${mediaManyToManyField}`)}
      ${opts?.id !== undefined ? this.postgres.sql` WHERE document.id = ${opts?.id} LIMIT 1` : this.postgres.sql``}
      GROUP BY collection.*
      ${opts?.skip !== undefined ? this.postgres.sql`OFFSET ${opts.skip}` : this.postgres.sql``}
      ${opts?.limit !== undefined ? this.postgres.sql`LIMIT ${opts.limit}` : this.postgres.sql``}`;

    const collectionEs = _collectionEs.map((tu) => ({
      ...tu._collection,
      medias: (isNil(tu._medias) ? [] : tu._medias)
        .filter((m) => !isNil(m))
        .map((m) => ({
          ...m,
          filepath: `/data/media/${datasetId}/${m.filepath}`,
        })),
    }));

    return collectionEs;
  }
}
