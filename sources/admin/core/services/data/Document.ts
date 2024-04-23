import { Document } from '../../types';
import AbstractDataManager from './AbstractDataManager';

/**
 * Data Manager for `document`.
 */
export class DocumentManager extends AbstractDataManager<Document> {
  /**
   * Default constructor
   */
  constructor() {
    super('Document');
  }
}
