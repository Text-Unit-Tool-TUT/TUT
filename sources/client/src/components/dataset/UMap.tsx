import { SigmaContainer, useRegisterEvents, useSetSettings, useSigma } from '@react-sigma/core';
import Graph from 'graphology';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import RAW_PALETTES from 'iwanthue/precomputed/force-vector-pimp.js';
import { forEach } from 'lodash';
import { FC, useEffect, useMemo } from 'react';
import { FaRegDotCircle } from 'react-icons/fa';
import { MdOutlineClear } from 'react-icons/md';
import { useNavigate } from 'react-router';
import { Coordinates } from 'sigma/types';

import { loadTextUnit } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getTextUnitURL } from '../../core/router';
import { TextUnitPosition } from '../../types';
import { Loader } from '../utils/Loader';
import { MarqueeController } from './MarqueeController';

const PALETTES = RAW_PALETTES as Record<number, number[]>;
const GREY = '#ccc';

const ReducersController: FC<{ hovered?: string | null; highlights?: Set<string> }> = ({
  hovered,
  highlights,
}) => {
  const setSettings = useSetSettings();

  useEffect(() => {
    setSettings({
      nodeReducer: (node, data) => ({
        ...data,
        color: !highlights || highlights.has(node) ? data.color : GREY,
        size: node === hovered ? data.size * 3 : data.size,
        zIndex: node === hovered ? 3 : highlights && highlights.has(node) ? 2 : 1,
      }),
    });
  }, [hovered, highlights, setSettings]);

  return null;
};

const Controls: FC<{ clearSelection?: () => void }> = ({ clearSelection }) => {
  const sigma = useSigma();

  return (
    <div className="controls">
      <button
        className="btn btn-outline-primary bg-white btn-sm"
        disabled={!clearSelection}
        onClick={() => {
          if (clearSelection) clearSelection();
        }}
      >
        <MdOutlineClear />
      </button>
      <button
        className="btn btn-outline-primary bg-white btn-sm ms-1"
        onClick={() => {
          sigma.getCamera().animatedReset();
        }}
      >
        <FaRegDotCircle />
      </button>
    </div>
  );
};

const EventsController: FC = () => {
  const { dataset } = useDatasetContext();
  const registerEvents = useRegisterEvents();
  const navigate = useNavigate();

  useEffect(() => {
    registerEvents({
      clickNode: async ({ node }) => {
        const textUnit = await loadTextUnit({ datasetSlug: dataset.slug, textUnitId: node });

        navigate(getTextUnitURL(dataset.slug, textUnit.document.id, textUnit.id));
      },
    });
  }, [dataset.slug, navigate, registerEvents]);

  return null;
};

const UMap: FC<{
  positions?: Record<string, TextUnitPosition>;
  highlights?: Set<string>;
  hovered?: string | null;
  rectangle?: [Coordinates, Coordinates] | null;
  onChangeRectangle?: (rectangle: [Coordinates, Coordinates] | null) => void;
}> = ({ positions, highlights, hovered, rectangle, onChangeRectangle }) => {
  const graph = useMemo(() => {
    const g = new Graph();
    const clusters = new Set<string>();
    forEach(positions, (value) => clusters.add(value.cluster));

    const palette = PALETTES[clusters.size] || PALETTES[15];

    forEach(positions, (value, key) =>
      g.addNode(key, { ...value, size: 4, color: palette[(+value.cluster + 2) % palette.length] }),
    );
    return g;
  }, [positions]);

  return (
    <div className="projection-chart user-select-none">
      {positions ? (
        <SigmaContainer graph={graph} settings={{ allowInvalidContainer: true, zIndex: true }}>
          <ReducersController hovered={hovered} highlights={highlights} />
          <EventsController />
          {onChangeRectangle && (
            <MarqueeController rectangle={rectangle} onChangeRectangle={onChangeRectangle} />
          )}
          <Controls
            clearSelection={
              rectangle && onChangeRectangle ? () => onChangeRectangle(null) : undefined
            }
          />
        </SigmaContainer>
      ) : (
        <Loader />
      )}
    </div>
  );
};

export default UMap;
