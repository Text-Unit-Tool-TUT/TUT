import { TextUnit } from '../../types';
import AbstractDataManager from './AbstractDataManager';

/**
 * Data Manager for `TextUnit`.
 */
export class TextUnitManager extends AbstractDataManager<TextUnit> {
  /**
   * Default constructor
   */
  constructor() {
    super('TextUnit', {
      mappings: {
        properties: {
          vector: {
            type: 'dense_vector',
            dims: 96,
          },
        },
      },
    });
  }
}
