import { FC, useEffect, useState } from 'react';

import { getSimilarTextUnits } from '../../core/api';
import { TextUnitEs } from '../../types';
import TextUnitLight from './TextUnitLight';

//TODO: move datasetId in context ?

const TextUnitMeta: FC<{ datasetId: string; textUnit: TextUnitEs }> = ({ datasetId, textUnit }) => {
  const [similarTextUnits, setSimilarTextUnit] = useState<TextUnitEs[]>([]);

  useEffect(() => {
    getSimilarTextUnits({ datasetId, textUnitId: textUnit.id }).then((r) =>
      setSimilarTextUnit(r.results),
    );
  }, [datasetId, textUnit, setSimilarTextUnit]);

  return (
    <article className="mb-4">
      <h2 className="fs-3">
        {textUnit.label} {textUnit.id}
      </h2>

      <ul className="list-unstyled">
        <span className="badge rounded-pill bg-primary me-2 small">
          source: {textUnit.source.label || textUnit.source.id}
        </span>
        {!!textUnit.tags?.length &&
          textUnit.tags.map((tag) => (
            <span key={tag} className="badge rounded-pill bg-primary me-4">
              {tag}
            </span>
          ))}
      </ul>

      {similarTextUnits.length > 0 && (
        <div className="d-flex flex-column gap-2">
          <h3 className="fs-5">Similar text units</h3>
          {similarTextUnits.map((tu) => (
            <TextUnitLight key={tu.id} dataset={datasetId} textUnit={tu} />
          ))}
        </div>
      )}
    </article>
  );
};

export default TextUnitMeta;
