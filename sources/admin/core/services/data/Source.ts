import { Source } from '../../types';
import AbstractDataManager from './AbstractDataManager';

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
}
