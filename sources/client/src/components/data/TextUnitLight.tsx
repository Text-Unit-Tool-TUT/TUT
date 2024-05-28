import { truncate } from 'lodash';
import { FC } from 'react';
import { FaLink } from 'react-icons/fa';

import { getTextUnitURL } from '../../core/router';
import { TextUnitEs } from '../../types';

const TextUnitLight: FC<{ datasetSlug: string; textUnit: TextUnitEs }> = ({
  datasetSlug,
  textUnit,
}) => {
  return (
    <article className="mb-4 d-flex flex-row align-items-center">
      <div className="flex-shrink-0">
        <a href={getTextUnitURL(datasetSlug, textUnit.document.id, textUnit.id)} className="me-3">
          <FaLink />
        </a>
      </div>
      <div className="flex-shrink-1 flex-grow-1">
        <p className="m-0">{truncate(textUnit.content, { length: 150, separator: ' ' })}</p>

        <ul className="list-unstyled m-0">
          <span className="badge rounded-pill bg-primary me-2 small">
            source: {textUnit.source.label || textUnit.source.id}
          </span>
          <span className="badge rounded-pill bg-primary me-2 small">
            document: {textUnit.document.label}
          </span>
          {!!textUnit.tags?.length &&
            textUnit.tags.map((tag) => (
              <span key={tag} className="badge rounded-pill bg-outline-primary me-2 small">
                {tag}
              </span>
            ))}
        </ul>
      </div>
    </article>
  );
};

export default TextUnitLight;
