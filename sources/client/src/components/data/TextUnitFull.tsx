import { FC } from 'react';

import { getTextUnitURL } from '../../core/router';
import { Components } from '../../generated/openapi';

const TextUnitFull: FC<{ dataset: string; textUnit: Components.Schemas.TextUnit }> = ({
  dataset,
  textUnit,
}) => {
  return (
    <article className="mb-4">
      <h1 className="fs-3">
        <a href={getTextUnitURL(dataset, textUnit.id)}>{textUnit.label}</a>
      </h1>

      {!!textUnit.tags?.length && (
        <ul className="list-unstyled">
          {textUnit.tags.map((tag) => (
            <span key={tag} className="badge rounded-pill bg-primary me-4">
              {tag}
            </span>
          ))}
        </ul>
      )}

      {textUnit.content.split(/\n/).map((str, i) => (
        <p key={i}>{str}</p>
      ))}
    </article>
  );
};

export default TextUnitFull;
