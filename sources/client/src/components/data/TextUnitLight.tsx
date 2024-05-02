import { truncate } from 'lodash';
import { FC } from 'react';

import { getTextUnitURL } from '../../core/router';
import { TextUnit } from '../../types';

const TextUnitLight: FC<{ dataset: string; textUnit: TextUnit }> = ({ dataset, textUnit }) => {
  return (
    <article className="mb-4">
      <h2 className="fs-4 mb-0">
        <a href={getTextUnitURL(dataset, textUnit.id)}>{textUnit.label}</a>
      </h2>

      <p className="m-0">{truncate(textUnit.content, { length: 80, separator: ' ' })}</p>

      {!!textUnit.tags?.length && (
        <ul className="list-unstyled">
          {textUnit.tags.map((tag) => (
            <span key={tag} className="badge rounded-pill bg-primary me-2 small">
              {tag}
            </span>
          ))}
        </ul>
      )}
    </article>
  );
};

export default TextUnitLight;
