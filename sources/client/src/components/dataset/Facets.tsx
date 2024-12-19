import { cleanFiltersState } from '@ouestware/facets';
import { Facet, FacetInput, useFacetsContext } from '@ouestware/facets-client';
import { isEmpty } from 'lodash';
import { FC, useMemo } from 'react';
import { FaRegCalendar, FaRegCheckSquare } from 'react-icons/fa';
import { GoNumber } from 'react-icons/go';
import { IoFilterOutline, IoText } from 'react-icons/io5';
import { IconType } from 'react-icons/lib';
import { LuListChecks } from 'react-icons/lu';
import { MdOutlineFilterAltOff } from 'react-icons/md';
import { PiBoundingBox } from 'react-icons/pi';

import { ExpandBlock } from '../../components/ExpandBlock';
import { useDatasetContext } from '../../core/context';

const ICONS_PER_FACET_TYPE: Record<Facet['type'], IconType> = {
  date: FaRegCalendar,
  content: IoText,
  boolean: FaRegCheckSquare,
  number: GoNumber,
  boundingBox: PiBoundingBox,
  keywords: LuListChecks,
};

export const Facets: FC = () => {
  const { facets } = useDatasetContext();
  const { state, setState } = useFacetsContext();
  const isStateEmpty = useMemo(() => isEmpty(cleanFiltersState(state)), [state]);

  return (
    <>
      <h3 className="fs-5 border-bottom py-3  d-flex flex-row align-items-center">
        <span className="flex-grow-1">
          <IoFilterOutline className="me-2 text-primary" /> Filters
        </span>
        <span className="flex-shrink-0 small">
          <button
            type="button"
            className="btn btn-sm btn-outline-dark ms-1"
            disabled={isStateEmpty}
            onClick={() => setState({})}
          >
            <MdOutlineFilterAltOff />
          </button>
        </span>
      </h3>
      {facets.map((facet, i) => {
        const Icon = ICONS_PER_FACET_TYPE[facet.type];
        return (
          <fieldset key={i} className="mt-2 small">
            <ExpandBlock initiallyExpanded={!!(state.filters || {})[facet.id]}>
              <>
                <Icon className="me-1 small text-muted" />{' '}
                {(state.filters || {})[facet.id] ? <strong>{facet.label}</strong> : facet.label}
              </>
              <div className="py-2">
                <FacetInput facet={facet} />
              </div>
            </ExpandBlock>
          </fieldset>
        );
      })}
    </>
  );
};
