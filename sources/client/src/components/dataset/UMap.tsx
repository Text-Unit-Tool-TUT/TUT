import { SigmaContainer, useSetSettings, useSigma } from '@react-sigma/core';
import Graph from 'graphology';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import RAW_PALETTES from 'iwanthue/precomputed/force-vector-pimp.js';
import { forEach } from 'lodash';
import { FC, useEffect, useMemo } from 'react';
import { FaRegDotCircle } from 'react-icons/fa';

import { TextUnitPosition } from '../../types';
import { Loader } from '../utils/Loader';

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

const Controls: FC = () => {
  const sigma = useSigma();

  return (
    <div className="controls">
      <button
        className="btn btn-outline-primary bg-white btn-sm"
        onClick={() => {
          sigma.getCamera().animatedReset();
        }}
      >
        <FaRegDotCircle />
      </button>
    </div>
  );
};

const UMap: FC<{
  positions?: Record<string, TextUnitPosition>;
  highlights?: Set<string>;
  hovered?: string | null;
}> = ({ positions, highlights, hovered }) => {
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
    <div className="projection-chart">
      {positions ? (
        <SigmaContainer graph={graph} settings={{ allowInvalidContainer: true, zIndex: true }}>
          <ReducersController hovered={hovered} highlights={highlights} />
          <Controls />
        </SigmaContainer>
      ) : (
        <Loader />
      )}
    </div>
  );
};

export default UMap;
