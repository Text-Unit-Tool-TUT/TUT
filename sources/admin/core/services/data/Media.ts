import { values } from 'lodash';

import { Media } from '../../types';
import { DataSet } from '../../types/';
import AbstractDataManager from './AbstractDataManager';
import { mediaManyToManyTableNames } from './mediaManyToMany';

/**
 * Data Manager for `media`.
 */
export class MediaManager extends AbstractDataManager<Media> {
  /**
   * Default constructor
   */
  constructor() {
    super('Media');
  }

  async deleteAll(dataset: DataSet): Promise<void> {
    await super.deleteAll(dataset);
    // Delete all many to many Media tables
    await Promise.all(
      values(mediaManyToManyTableNames).map(async (manyToManyTableName) => {
        await this.postgres
          .sql`DROP TABLE IF EXISTS ${this.postgres.sql(manyToManyTableName.getTableName(dataset.slug))}`;
      }),
    );
  }
}
