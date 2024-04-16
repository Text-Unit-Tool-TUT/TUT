import { Document } from '../../types';
import { AbstractDataManager } from './AbstractDataManager';

/**
 * Data Manager for `document`.
 */
export class DocumentManager extends AbstractDataManager<Document> {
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
    return `${slug}_document`;
  }

  /**
   * Return the PG table name based on the slug.
   */
  protected getPgName(slug: string): string {
    return `${slug}_Document`;
  }

  /**
   * Find all element of the dataset
   */
  protected async findAll(slug: string): Promise<Document[]> {
    return await this.postgres.sql<Document[]>`SELECT * FROM "${this.getPgName(slug)}"`;
  }

  /**
   * Find a specific element by its ID in the dataset
   */
  protected async findById(slug: string, id: string): Promise<Document> {
    const [element] = await this.postgres.sql<
      Document[]
    >`SELECT * FROM "${this.getPgName(slug)}" WHERE id = ${id} LIMIT 1`;
    if (!element) throw new Error('Not found');
    return element;
  }
}
