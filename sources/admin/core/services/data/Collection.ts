import { Collection } from '../../types';
import AbstractDataManager from './AbstractDataManager';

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
}
