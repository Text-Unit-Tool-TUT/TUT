import cx from 'classnames';
import { truncate } from 'lodash';
import { FC, useMemo } from 'react';
import { FaLink } from 'react-icons/fa';

import { useDatasetContext } from '../../core/context';
import { getTextUnitURL } from '../../core/router';
import { TextUnitEs } from '../../types';

const TextUnitLight: FC<{ datasetSlug: string; textUnit: TextUnitEs }> = ({
  datasetSlug,
  textUnit,
}) => {
  const { dataset } = useDatasetContext();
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
      </div>
    </article>
  );
};

export default TextUnitLight;
