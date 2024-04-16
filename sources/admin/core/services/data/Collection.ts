import { Collection } from '../../types';
import { AbstractDataManager } from './AbstractDataManager';

/**
 * Data Manager for `Collection`.
 */
export class CollectionManager extends AbstractDataManager<Collection> {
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
    return `${slug}_collection`;
  }

  /**
   * Return the PG table name based on the slug.
   */
  protected getPgName(slug: string): string {
    return `${slug}_Collection`;
  }

  /**
   * Find all element of the dataset
   */
  protected async findAll(slug: string): Promise<Collection[]> {
    return await this.postgres.sql<Collection[]>`SELECT * FROM "${this.getPgName(slug)}"`;
  }

  /**
   * Find a specific element by its ID in the dataset
   */
  protected async findById(slug: string, id: string): Promise<Collection> {
    const [element] = await this.postgres.sql<
      Collection[]
    >`SELECT * FROM "${this.getPgName(slug)}" WHERE id = ${id} LIMIT 1`;
    if (!element) throw new Error('Not found');
    return element;
  }
}
