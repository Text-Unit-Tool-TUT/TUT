import { truncate } from 'lodash';
import { FC, useMemo } from 'react';
import { FaLink } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import { useDatasetContext } from '../../core/context';
import { getDocumentURL, getSourceURL, getTextUnitURL } from '../../core/router';
import { BadgeType, TextUnitEs } from '../../types';
import Badge from '../utils/Badge';

const TextUnitLight: FC<{
  datasetSlug: string;
  textUnit: TextUnitEs;
  noSourceBadge?: boolean;
  noDocumentBadge?: boolean;
}> = ({ datasetSlug, textUnit, noSourceBadge, noDocumentBadge }) => {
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
      ...(textUnit.tags || []).map((tag) => ({ value: tag })),
    ],
    [
      noSourceBadge,
      translate,
      textUnit.source.label,
      textUnit.source.id,
      textUnit.document.label,
      textUnit.document.id,
      textUnit.tags,
      datasetSlug,
      noDocumentBadge,
    ],
  );

  return (
    <article className="mb-4">
      <p className="m-0">{truncate(textUnit.content, { length: 150, separator: ' ' })}</p>

      <ul className="list-unstyled m-0">
        {badges.map((badgeData, i) => (
          <Badge key={i} {...badgeData} />
        ))}
      </ul>
      <Link
        to={getTextUnitURL(datasetSlug, textUnit.document.id, textUnit.id)}
        className="btn btn-link px-0 btn-sm"
      >
        <FaLink /> Read full content
      </Link>
    </article>
  );
};

export default TextUnitLight;
