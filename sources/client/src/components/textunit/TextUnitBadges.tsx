import { FC, useMemo } from 'react';

import { useDatasetContext } from '../../core/context';
import { getCollectionURL, getDocumentURL, getSourceURL } from '../../core/router';
import { BadgeType } from '../../types';
import Badge from '../Badge';
import { TextUnitProps } from './types';

export const TextUnitBadges: FC<TextUnitProps> = ({
  datasetSlug,
  textUnit,
  noSourceBadge,
  noCollectionBadge,
  noDocumentBadge,
  noLinks,
}) => {
  const { translate } = useDatasetContext();
  const badges: BadgeType[] = useMemo(
    () => [
      ...(noSourceBadge || !textUnit.source
        ? []
        : [
            {
              label: translate('Source'),
              value: textUnit.source.label || textUnit.source.id,
              link: !noLinks ? getSourceURL(datasetSlug, textUnit.source.id) : undefined,
            },
          ]),
      ...(noDocumentBadge
        ? []
        : [
            {
              label: translate('Document'),
              value: textUnit.document.label || textUnit.document.id,
              link: !noLinks ? getDocumentURL(datasetSlug, textUnit.document.id) : undefined,
            },
          ]),
      ...(noCollectionBadge || !textUnit.collection
        ? []
        : [
            {
              label: translate('Collection'),
              value: textUnit.collection.label || textUnit.collection.id,
              link:
                !noLinks && textUnit.collection.id
                  ? getCollectionURL(datasetSlug, textUnit.collection.id)
                  : undefined,
            },
          ]),
    ],
    [
      noSourceBadge,
      translate,
      textUnit.source,
      textUnit.document.label,
      textUnit.document.id,
      textUnit.collection,
      noLinks,
      datasetSlug,
      noDocumentBadge,
      noCollectionBadge,
    ],
  );
  return (
    <>
      {badges.map((badgeData, i) => (
        <Badge key={i} {...badgeData} />
      ))}
    </>
  );
};
