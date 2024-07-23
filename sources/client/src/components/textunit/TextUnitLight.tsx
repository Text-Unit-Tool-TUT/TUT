import { truncate } from 'lodash';
import { FC } from 'react';
import { FaLink } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import { getTextUnitURL } from '../../core/router';
import { TextUnitBadges } from './TextUnitBadges';
import { TextUnitProps } from './types';

export const TextUnitLight: FC<TextUnitProps> = (props) => {
  const { datasetSlug, textUnit } = props;

  return (
    <article className="mb-4">
      <p className="m-0">{truncate(textUnit.content, { length: 150, separator: ' ' })}</p>

      <div>
        <TextUnitBadges {...props} />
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
