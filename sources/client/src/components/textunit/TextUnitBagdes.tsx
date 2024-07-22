import { FC, useMemo } from 'react';

import { useDatasetContext } from '../../core/context';
import { getCollectionURL, getDocumentURL, getSourceURL } from '../../core/router';
import { BadgeType } from '../../types';
import Badge from '../utils/Badge';
import { TextUnitProps } from './types';

export const TextUnitBadges: FC<TextUnitProps> = ({
  datasetSlug,
  textUnit,
  noSourceBadge,
  noCollectionBadge,
  noDocumentBadge,
}) => {
  const { translate } = useDatasetContext();
  const badges: BadgeType[] = useMemo(
    () => [
      ...(noSourceBadge
        ? []
        : [
            {
              label: translate('Source'),
              value: textUnit.source.label || textUnit.source.id,
              link: getSourceURL(datasetSlug, textUnit.source.id),
            },
          ]),
      ...(noDocumentBadge
        ? []
        : [
            {
              label: translate('Document'),
              value: textUnit.document.label,
              link: getDocumentURL(datasetSlug, textUnit.document.id),
            },
          ]),
      ...(noCollectionBadge
        ? []
        : [
            {
              label: translate('Collection'),
              value: textUnit.collection.label,
              link: getCollectionURL(datasetSlug, textUnit.collection.id),
            },
          ]),
      ...(textUnit.tags || []).map((tag) => ({ value: tag })),
    ],
    [
      noSourceBadge,
      translate,
      textUnit.source.label,
      textUnit.source.id,
      textUnit.document.label,
      textUnit.document.id,
      textUnit.collection.label,
      textUnit.collection.id,
      textUnit.tags,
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
