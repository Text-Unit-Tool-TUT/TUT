import { truncate } from 'lodash';
import { FC, useEffect, useMemo, useState } from 'react';
import { FaLink } from 'react-icons/fa';
import { Link } from 'react-router-dom';

import { getSimilarTextUnits } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getCollectionURL, getDocumentURL, getSourceURL, getTextUnitURL } from '../../core/router';
import { BadgeType, TextUnitEs } from '../../types';
import { MediaGallery } from '../MediaGallery';
import UMap from '../dataset/UMap';
import Badge from '../utils/Badge';

export type TextUnitProps = {
  datasetSlug: string;
  textUnit: TextUnitEs;
  noSourceBadge?: boolean;
  noDocumentBadge?: boolean;
  noCollectionBadge?: boolean;
};

export const TextUnitBadges: FC<TextUnitProps> = ({
  datasetSlug,
  textUnit,
  noSourceBadge,
  noCollectionBadge,
  noDocumentBadge,
}) => {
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
      ...(noCollectionBadge
        ? []
        : [
            {
              label: translate('Collection'),
              value: textUnit.collection.label,
              link: getCollectionURL(datasetSlug, textUnit.collection.id),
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
      textUnit.collection.label,
      textUnit.collection.id,
      textUnit.tags,
      datasetSlug,
      noDocumentBadge,
      noCollectionBadge,
    ],
  );

  return (
    <>
      {badges.map((badgeData, i) => (
        <Badge key={i} {...badgeData} />
      ))}
    </>
  );
};

export const TextUnitLight: FC<TextUnitProps> = (props) => {
  const { datasetSlug, textUnit } = props;

  return (
    <article className="mb-4">
      <p className="m-0">{truncate(textUnit.content, { length: 150, separator: ' ' })}</p>

      <div>
        <TextUnitBadges {...props} />
      </div>

      <Link
        to={getTextUnitURL(datasetSlug, textUnit.document.id, textUnit.id)}
        className="btn btn-link px-0 btn-sm"
      >
        <FaLink /> Read full content
      </Link>
    </article>
  );
};

export const TextUnitMeta: FC<TextUnitProps> = (props) => {
  const { datasetSlug, textUnit } = props;
  const { positionsState, translate } = useDatasetContext();
  const [similarTextUnits, setSimilarTextUnit] = useState<TextUnitEs[]>([]);
  const highlights = useMemo(
    () => new Set([textUnit.id, ...similarTextUnits.map((u) => u.id)]),
    [similarTextUnits, textUnit.id],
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

      <div className="mb-2">
        <TextUnitBadges {...props} />
      </div>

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
