import { ModelNameType } from '../../types';

export const mediaManyToManyTableNames: Record<
  Exclude<ModelNameType, 'Media'>,
  { getTableName: (slug: string) => string }
> = {
  Collection: { getTableName: (slug) => `_${slug}_Collection_medias` },
  Document: { getTableName: (slug) => `_${slug}_Document_medias` },
  TextUnit: { getTableName: (slug) => `_${slug}_Media_textUnits` },
  Source: { getTableName: (slug) => `_${slug}_Media_sources` },
};
