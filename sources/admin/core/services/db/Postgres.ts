import pg from 'postgres';

import { config } from '../../config';
import { isNil } from 'lodash';

export class Postgres {
  /**
   * PG client.
   */
  public sql: pg.Sql;

  /**
   * Singleton instance
   */
  private static instance: Postgres | null = null;

  /**
   * Singleton getInstance
   */
  static getInstance(): Postgres {
    if (Postgres.instance === null) {
      Postgres.instance = new Postgres();
    }
    return Postgres.instance;
  }

  /**
   * Postgres default constructor.
   */
  private constructor() {
    this.sql = pg(config.postgres.url);
  }

  /**
   * Check if the given table exists in the db.
   */
  async isTableExist(name: string): Promise<boolean> {
    const [row] = await this.sql<
      Array<{ result: string | null }>
    >`SELECT to_regclass('public."${this.sql(name)}"') AS result`;
    if (!row || isNil(row.result)) return false;
    return true;
  }
}
