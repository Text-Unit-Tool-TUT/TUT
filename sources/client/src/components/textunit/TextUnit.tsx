import { truncate } from 'lodash';
import { FC, HTMLAttributes, useMemo } from 'react';
import { FaLink } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import { getTextUnitURL } from '../../core/router';
import { TextUnitBadges } from './TextUnitBadges';
import { TextUnitProps } from './types';

export const TextUnit: FC<
  TextUnitProps & { noTruncation?: boolean } & HTMLAttributes<HTMLElement>
> = (props) => {
  const {
    datasetSlug,
    textUnit,
    noSourceBadge,
    noDocumentBadge,
    noCollectionBadge,
    noLinks,
    noTruncation,
    ...htmlProps
  } = props;

  const content = useMemo(() => {
    return noTruncation
      ? textUnit.content
      : truncate(textUnit.content, { length: 150, separator: ' ' });
  }, [textUnit.content, noTruncation]);

  return (
    <article {...htmlProps}>
      {textUnit.label && <p className="m-0 fst-italic mb-1">{textUnit.label}</p>}
      <p className="m-0">{content}</p>

      <div>
        <TextUnitBadges
          datasetSlug={datasetSlug}
          textUnit={textUnit}
          noSourceBadge={noSourceBadge}
          noDocumentBadge={noDocumentBadge}
          noCollectionBadge={noCollectionBadge}
          noLinks={noLinks}
        />
      </div>

      {!props.noLinks && (
        <Link
          to={getTextUnitURL(datasetSlug, textUnit.document.id, textUnit.id)}
          className="btn btn-link px-0 btn-sm"
        >
          <FaLink /> Read full content
        </Link>
      )}
    </article>
  );
};
