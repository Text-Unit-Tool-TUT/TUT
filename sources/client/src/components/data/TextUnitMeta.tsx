import { FC, useEffect, useMemo, useState } from 'react';

import { getSimilarTextUnits } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getDocumentURL, getSourceURL } from '../../core/router';
import { BadgeType, TextUnitEs } from '../../types';
import { MediaGallery } from '../MediaGallery';
import UMap from '../dataset/UMap';
import Badge from '../utils/Badge';
import TextUnitLight from './TextUnitLight';

//TODO: move datasetId in context ?

const TextUnitMeta: FC<{
  datasetSlug: string;
  textUnit: TextUnitEs;
  noSourceBadge?: boolean;
  noDocumentBadge?: boolean;
}> = ({ datasetSlug, textUnit, noSourceBadge, noDocumentBadge }) => {
  const { positionsState, translate } = useDatasetContext();
  const [similarTextUnits, setSimilarTextUnit] = useState<TextUnitEs[]>([]);
  const highlights = useMemo(
    () => new Set([textUnit.id, ...similarTextUnits.map((u) => u.id)]),
    [similarTextUnits, textUnit.id],
  );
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
        {badges.map((badgeData, i) => (
          <Badge key={i} {...badgeData} />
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
          <h3 className="fs-5">Similar {translate('TextUnit', true)}</h3>
          {similarTextUnits.map((tu) => (
            <TextUnitLight key={tu.id} datasetSlug={datasetSlug} textUnit={tu} />
          ))}
        </div>
      )}
    </article>
  );
};

export default TextUnitMeta;
