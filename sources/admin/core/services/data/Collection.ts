import type { Context } from '.keystone/types';
import { DataManager } from './DataManager';

/**
 * Data Manager for `Collection`.
 */
export class CollectionManager extends DataManager {
  /**
   * Default constructor
   *
   * @param context Keystone context
   */
  constructor(context: Context) {
    super(context);
  }

  /**
   * Return the ES alias name based on the slug.
   */
  protected getEsName(slug: string): string {
    return `${slug}_collection`;
  }

  /**
   * Return the PG table name based on the slug.
   */
  protected getPgName(slug: string): string {
    return `${slug}_Collection`;
  }

  /**
   * Return the PG SQL query for retrieving all document, or just one if unique is specified.
   */
  protected getPgQuery(slug: string, unique = false): string {
    return `SELECT * FROM "${this.getPgName(slug)}" ${unique ? 'WHERE id = $1' : ''}`;
  }
}
