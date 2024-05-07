import {
  Collection,
  Document,
  Media,
  Source,
  TextUnit,
  TextUnitExtraEs,
  WithExtraFields,
} from '../../types';
import AbstractDataManager from './AbstractDataManager';
import { mediaManyToManyTableNames } from './mediaManyToMany';

/**
 * Data Manager for `TextUnit`.
 */
export class TextUnitManager extends AbstractDataManager<TextUnit, TextUnitExtraEs> {
  /**
   * Default constructor
   */
  constructor() {
    // extend mapping with extraField
    super('TextUnit');
  }

  /**
   * ES data payload
   */
  protected async getElasticPayload(slug: string, id?: string): Promise<TextUnitExtraEs[]> {
    const modelManyToManyField = 'Media' < this.modelName ? 'B' : 'A';
    const mediaManyToManyField = 'Media' < this.modelName ? 'A' : 'B';

    const _textUnitsEs = await this.postgres.sql<
      {
        _textunit: WithExtraFields<TextUnit>;
        _document: WithExtraFields<Document>;
        _source: WithExtraFields<Source>;
        _collection: WithExtraFields<Collection>;
        _parent?: WithExtraFields<TextUnit>;
        _medias: WithExtraFields<Media>[];
      }[]
    >`SELECT to_json(textunit.*) as _textunit, to_json(_document.*) as _document,  to_json(_source.*) as _source, to_json(_collection.*) as _collection, to_json(_parent.*) AS _parent, to_json(_medias.*) AS _medias FROM ${this.getPgName(slug)} textunit
        LEFT JOIN ${this.postgres.sql(`${slug}_Document`)} _document ON _document.id = textunit.document
        LEFT JOIN ${this.postgres.sql(`${slug}_Source`)} _source ON _source.id = textunit.source
        LEFT JOIN ${this.postgres.sql(`${slug}_Collection`)} _collection ON _collection.id = _document.collection
        LEFT JOIN ${this.getPgName(slug)} _parent ON _parent.id = textunit.parent
        LEFT JOIN ${this.postgres.sql(mediaManyToManyTableNames['TextUnit'](slug))} _media ON ${this.postgres.sql(`_media.${modelManyToManyField}`)} = textunit.id
        LEFT JOIN ${this.postgres.sql(`${slug}_Media`)} _medias ON _medias.id = ${this.postgres.sql(`_media.${mediaManyToManyField}`)}
    
      ${id !== undefined ? this.postgres.sql` WHERE textunit.id = ${id} LIMIT 1` : this.postgres.sql``}`;
    const textUnitEs = _textUnitsEs.map((tu) => ({
      id: tu._textunit.id,
      textunit: tu._textunit,
      // replace FK id by the join results
      document: tu._document,
      source: tu._source,
      collection: tu._collection,
      parent: tu._parent,
      medias: tu._medias,
    }));
    console.log(JSON.stringify(textUnitEs, null, 2));

    return textUnitEs;
  }
}
