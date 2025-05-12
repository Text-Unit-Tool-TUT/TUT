import { isNil } from 'lodash';

import { Media, Source, SourceEs, WithExtraFields } from '../../types';
import AbstractDataManager from './AbstractDataManager';
import { mediaManyToManyTableNames } from './mediaManyToMany';

/**
 * Data Manager for `source`.
 */
export class SourceManager extends AbstractDataManager<Source> {
  /**
   * Default constructor
   */
  constructor() {
    super('Source');
  }

  /**
   * ES data payload
   */
  protected async getElasticPayload(
    slug: string,
    opts?: { id?: string; skip?: number; limit?: number },
  ): Promise<SourceEs[]> {
    const modelManyToManyField = 'Media' < this.modelName ? 'B' : 'A';
    const mediaManyToManyField = 'Media' < this.modelName ? 'A' : 'B';
    const datasetId = await this.getDataSetId(slug);

    const _sourceEs = await this.postgres.sql<
      {
        _source: WithExtraFields<Source>;
        _medias: WithExtraFields<Media>[];
      }[]
    >`SELECT 
        to_json(source.*) as _source, 
        to_json(array_agg(_medias.*)) AS _medias 
      FROM ${this.getPgName(slug)} source
        LEFT JOIN ${this.postgres.sql(mediaManyToManyTableNames['Source'].getTableName(slug))} _media ON ${this.postgres.sql(`_media.${modelManyToManyField}`)} = source.id
        LEFT JOIN ${this.postgres.sql(`${slug}_Media`)} _medias ON _medias.id = ${this.postgres.sql(`_media.${mediaManyToManyField}`)}
      ${opts?.id !== undefined ? this.postgres.sql` WHERE document.id = ${opts.id} LIMIT 1` : this.postgres.sql``}
      GROUP BY source.*
      ${opts?.skip !== undefined ? this.postgres.sql`OFFSET ${opts.skip}` : this.postgres.sql``}
      ${opts?.limit !== undefined ? this.postgres.sql`LIMIT ${opts.limit}` : this.postgres.sql``}`;

    const sourceEs = _sourceEs.map((tu) => ({
      ...tu._source,
      medias: (isNil(tu._medias) ? [] : tu._medias)
        .filter((m) => !isNil(m))
        .map((m) => ({
          ...m,
          filepath: `/data/media/${datasetId}/${m.filepath}`,
        })),
    }));

    return sourceEs;
  }
}
