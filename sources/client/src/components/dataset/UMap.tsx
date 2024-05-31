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

const ReducersController: FC<{ highlights?: Set<string> }> = ({ highlights }) => {
  const setSettings = useSetSettings();

  useEffect(() => {
    setSettings({
      nodeReducer: highlights
        ? (node, data) => (highlights.has(node) ? data : { ...data, color: GREY })
        : undefined,
    });
  }, [highlights, setSettings]);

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
}> = ({ positions, highlights }) => {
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
        <SigmaContainer graph={graph} settings={{ allowInvalidContainer: true }}>
          <ReducersController highlights={highlights} />
          <Controls />
        </SigmaContainer>
      ) : (
        <Loader />
      )}
    </div>
  );
};

export default UMap;
