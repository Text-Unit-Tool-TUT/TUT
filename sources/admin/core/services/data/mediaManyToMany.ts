import { ModelNameType } from '../../types';

export const mediaManyToManyTableNames: Record<
  Exclude<ModelNameType, 'Media'>,
  (slug: string) => string
> = {
  Collection: (slug) => `_${slug}_Collection_medias`,
  Document: (slug) => `_${slug}_Document_medias`,
  TextUnit: (slug) => `_${slug}_Media_textUnits`,
  Source: (slug) => `_${slug}_Media_sources`,
};
