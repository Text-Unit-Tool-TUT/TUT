import { Source } from '../../types';
import { AbstractDataManager } from './AbstractDataManager';

/**
 * Data Manager for `source`.
 */
export class SourceManager extends AbstractDataManager<Source> {
  /**
   * Default constructor
   */
  constructor() {
    super();
  }

  /**
   * Return the ES alias name based on the slug.
   */
  protected getEsName(slug: string): string {
    return `${slug}_source`;
  }

  /**
   * Return the PG table name based on the slug.
   */
  protected getPgName(slug: string): string {
    return `${slug}_Source`;
  }

  /**
   * Return the PG SQL query for retrieving all document, or just one if unique is specified.
   */
  protected getPgQuery(slug: string, unique = false): string {
    return `SELECT * FROM "${this.getPgName(slug)}" ${unique ? 'WHERE id = $1' : ''}`;
  }

  /**
   * Find all element of the dataset
   */
  protected async findAll(slug: string): Promise<Source[]> {
    return await this.postgres.sql<Source[]>`SELECT * FROM "${this.getPgName(slug)}"`;
  }

  /**
   * Find a specific element by its ID in the dataset
   */
  protected async findById(slug: string, id: string): Promise<Source> {
    const [element] = await this.postgres.sql<
      Source[]
    >`SELECT * FROM "${this.getPgName(slug)}" WHERE id = ${id} LIMIT 1`;
    if (!element) throw new Error('Not found');
    return element;
  }
}
