import cx from 'classnames';
import { FC, useEffect, useMemo, useState } from 'react';

import { getSimilarTextUnits } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { TextUnitEs } from '../../types';
import { MediaGallery } from '../MediaGallery';
import UMap from '../dataset/UMap';
import TextUnitLight from './TextUnitLight';

//TODO: move datasetId in context ?

const TextUnitMeta: FC<{ datasetSlug: string; textUnit: TextUnitEs }> = ({
  datasetSlug,
  textUnit,
}) => {
  const { dataset, positionsState } = useDatasetContext();
  const [similarTextUnits, setSimilarTextUnit] = useState<TextUnitEs[]>([]);
  const highlights = useMemo(
    () => new Set([textUnit.id, ...similarTextUnits.map((u) => u.id)]),
    [similarTextUnits, textUnit.id],
  );
  const badges: { label?: string; value: string; className?: string }[] = useMemo(
    () => [
      {
        label: dataset.sourceLabel,
        value: textUnit.source.label || textUnit.source.id,
      },
      { label: dataset.documentLabel, value: textUnit.document.label },
      ...(textUnit.tags || []).map((tag) => ({ value: tag })),
    ],
    [
      dataset.documentLabel,
      dataset.sourceLabel,
      textUnit.document.label,
      textUnit.source.id,
      textUnit.source.label,
      textUnit.tags,
    ],
  );

  useEffect(() => {
    getSimilarTextUnits({ datasetSlug, textUnitId: textUnit.id }).then((r) =>
      setSimilarTextUnit(r.results),
    );
  }, [datasetSlug, textUnit, setSimilarTextUnit]);

  return (
    <article className="mb-4">
      <h2 className="fs-3">
        {textUnit.label} {textUnit.id}
      </h2>

      <ul className="list-unstyled">
        {badges.map(({ label, value, className }, i) => (
          <span
            key={i}
            className={cx(
              'badge rounded-pill me-2',
              className || 'text-primary border border-primary',
            )}
          >
            {label && <span className="opacity-50">{label}: </span>}
            {value}
          </span>
        ))}
      </ul>

      {positionsState.type === 'loading' ||
        (Object.keys(positionsState.positions).length > 0 && (
          <>
            <UMap
              positions={positionsState.positions}
              highlights={highlights}
              hovered={textUnit.id}
            />
            <br />
          </>
        ))}

      {textUnit.medias && textUnit.medias.length > 0 && (
        <>
          <div className="d-flex flex-column gap-2">
            <h3 className="fs-5">Medias</h3>
            <MediaGallery medias={textUnit.medias} />
          </div>
          <br />
        </>
      )}

      {similarTextUnits.length > 0 && (
        <div className="d-flex flex-column gap-2">
          <h3 className="fs-5">Similar text units</h3>
          {similarTextUnits.map((tu) => (
            <TextUnitLight key={tu.id} datasetSlug={datasetSlug} textUnit={tu} />
          ))}
        </div>
      )}
    </article>
  );
};

export default TextUnitMeta;
