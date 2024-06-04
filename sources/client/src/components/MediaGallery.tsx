import { FC, useMemo } from 'react';
import ImageGallery from 'react-image-gallery';

import { components } from '../generated/openapi';

type Media = components['schemas']['WithExtraFields_Media_'];

export const MediaGallery: FC<{ medias: Media[] }> = ({ medias }) => {
  const items = useMemo(
    () =>
      medias.map((m) => ({
        original: `${m.filepath}`,
        originalTitle: m.label,
        originalAlt: m.alt,
      })),
    [medias],
  );
  return <ImageGallery showBullets showPlayButton={false} items={items} />;
};
