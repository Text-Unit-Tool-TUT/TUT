import { DataSet } from '../../types';
import { Postgres } from '../db/Postgres';
import { CollectionManager } from './Collection';
import { DocumentManager } from './Document';
import { TextUnitManager } from './TextUnit';
import { SourceManager } from './Source';
import { MediaManager } from './Media';

export class DatasetManager {
  /**
   * PG client
   */
  private postgres: Postgres;
  /**
   * Data Manager for `collection`
   */
  private collectionManager: CollectionManager;
  /**
   * Data Manager for `document`
   */
  private documentManager: DocumentManager;
  /**
   * Data Manager for `textunit`
   */
  private textunitManager: TextUnitManager;
  /**
   * Data Manager for `source`
   */
  private sourceManager: SourceManager;
  /**
   * Data Manager for `media`
   */
  private mediaManager: MediaManager;

  /**
   * Default constructor.
   */
  constructor() {
    this.postgres = Postgres.getInstance();
    this.collectionManager = new CollectionManager();
    this.documentManager = new DocumentManager();
    this.textunitManager = new TextUnitManager();
    this.sourceManager = new SourceManager();
    this.mediaManager = new MediaManager();
  }

  /**
   * Index the given dataset by :
   * - index the dataset in ES  & create related index in ES
   * NB: at next startup,  dataset tables are auto-created by keystone, and
   * a custom script is run to import the data and index them in ES
   */
  async createOrUpdate(id: string): Promise<void> {
    const dataset = await this.findById(id);

    // Create the index
    await this.collectionManager.indexAll(dataset.id);
    await this.documentManager.indexAll(dataset.id);
    await this.textunitManager.indexAll(dataset.id);
    await this.sourceManager.indexAll(dataset.id);
    await this.mediaManager.indexAll(dataset.id);
  }

  /**
   * Delete the given dataset.
   * - delete all ES index
   * - delete all data in PG
   */
  async delete(dataset: DataSet): Promise<void> {
    // Delete all (/!\ order is important)
    await this.mediaManager.deleteAll(dataset);
    await this.sourceManager.deleteAll(dataset);
    await this.textunitManager.deleteAll(dataset);
    await this.documentManager.deleteAll(dataset);
    await this.collectionManager.deleteAll(dataset);
  }

  /**
   * Retrieve a dataset by its ID.
   */
  async findById(id: string): Promise<DataSet> {
    const [dataset] = await this.postgres.sql<
      DataSet[]
    >`SELECT * from "DataSet" WHERE id = ${id} LIMIT 1`;
    if (!dataset) throw new Error('Not found');
    return dataset;
  }
}
