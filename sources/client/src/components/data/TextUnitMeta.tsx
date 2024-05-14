import { FC } from 'react';

import { Components } from '../../generated/openapi';

const TextUnitMeta: FC<{ textUnit: Components.Schemas.TextUnit }> = ({ textUnit }) => {
  return (
    <article className="mb-4">
      <h2 className="fs-3">{textUnit.label}</h2>

      <ul className="list-unstyled">
        <span className="badge rounded-pill bg-primary me-2 small">source: {textUnit.source}</span>
        {!!textUnit.tags?.length &&
          textUnit.tags.map((tag) => (
            <span key={tag} className="badge rounded-pill bg-primary me-4">
              {tag}
            </span>
          ))}
      </ul>
    </article>
  );
};

export default TextUnitMeta;
