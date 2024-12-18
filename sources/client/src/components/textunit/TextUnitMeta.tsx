import { FC, useEffect, useMemo, useState } from 'react';

import { getSimilarTextUnits } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { TextUnitEs } from '../../types';
import { MediaGallery } from '../MediaGallery';
import UMap from '../dataset/UMap';
import { TextUnit } from './TextUnit';
import { TextUnitBadges } from './TextUnitBadges';
import { TextUnitTags } from './TextUnitTags';
import { TextUnitProps } from './types';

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
      <h2 className="fs-3 truncate">{textUnit.label || textUnit.id}</h2>

      <div className="mb-4 d-flex">
        <TextUnitBadges {...props} />
      </div>

      {positionsState.type === 'loading' ||
        (Object.keys(positionsState.positions).length > 0 && (
          <div className="mb-4 d-flex flex-column">
            <UMap
              positions={positionsState.positions}
              highlights={highlights}
              hovered={textUnit.id}
            />
          </div>
        ))}

      <div className="mb-4 d-flex flex-column">
        <h3 className="fs-5">Tags</h3>
        <TextUnitTags {...props} />
      </div>

      {textUnit.medias && textUnit.medias.length > 0 && (
        <div className="mb-4 d-flex flex-column">
          <h3 className="fs-5">Medias</h3>
          <MediaGallery medias={textUnit.medias} />
        </div>
      )}

      {similarTextUnits.length > 0 && (
        <div className="mb-4 d-flex flex-column">
          <h3 className="fs-5 mb-3">Similar {translate('TextUnit', true)}</h3>
          {similarTextUnits.map((tu) => (
            <TextUnit className="mb-3" key={tu.id} datasetSlug={datasetSlug} textUnit={tu} />
          ))}
        </div>
      )}
    </article>
  );
};
