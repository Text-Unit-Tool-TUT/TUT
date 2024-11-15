import { Loader } from '@ouestware/loaders';
import { SigmaContainer, useRegisterEvents, useSetSettings, useSigma } from '@react-sigma/core';
import cx from 'classnames';
import { Property } from 'csstype';
import Graph from 'graphology';
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import RAW_PALETTES from 'iwanthue/precomputed/force-vector-pimp.js';
import { forEach } from 'lodash';
import { FC, useEffect, useMemo, useState } from 'react';
import { FullScreen, useFullScreenHandle } from 'react-full-screen';
import { AiOutlineExpandAlt, AiOutlineShrink } from 'react-icons/ai';
import { FaRegDotCircle } from 'react-icons/fa';
import { GrCursor } from 'react-icons/gr';
import { TbMarquee2 } from 'react-icons/tb';
import { useNavigate } from 'react-router';
import { Coordinates } from 'sigma/types';

import { loadTextUnit } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getTextUnitURL } from '../../core/router';
import { getAsyncMemoData, useAsyncMemo } from '../../hooks/useAsyncMemo';
import { TextUnitPosition } from '../../types';
import { TextUnitLight } from '../textunit/TextUnitLight';
import { MarqueeController } from './MarqueeController';

const PALETTES = RAW_PALETTES as Record<number, number[]>;
const GREY = '#ccc';

const ReducersController: FC<{
  hovered?: string | null;
  selected?: string | null;
  highlights?: Set<string>;
}> = ({ selected, hovered, highlights }) => {
  const setSettings = useSetSettings();

  useEffect(() => {
    setSettings({
      nodeReducer: (node, data) => ({
        ...data,
        highlighted: selected === node,
        color: !highlights || highlights.has(node) ? data.color : GREY,
        size: node === hovered ? data.size * 3 : data.size,
        zIndex: node === hovered ? 3 : highlights && highlights.has(node) ? 2 : 1,
      }),
    });
  }, [hovered, highlights, setSettings, selected]);

  return null;
};

const Controls: FC<{
  selectionMode?: 'click' | 'marquee';
  toggleSelectionMode?: () => void;
  isFullscreen: boolean;
  setIsFullscreen: (isFullscreen: boolean) => void;
}> = ({ selectionMode, toggleSelectionMode, isFullscreen, setIsFullscreen }) => {
  const sigma = useSigma();

  return (
    <div className="controls">
      {selectionMode && toggleSelectionMode && (
        <button
          className="btn btn-primary btn-sm"
          onClick={() => {
            toggleSelectionMode();
          }}
        >
          {selectionMode === 'click' ? <TbMarquee2 /> : <GrCursor />}
        </button>
      )}
      <button
        className="btn btn-primary btn-sm ms-1"
        onClick={() => {
          sigma.getCamera().animatedReset();
        }}
      >
        <FaRegDotCircle />
      </button>
      <button
        className="btn btn-primary btn-sm ms-1"
        onClick={() => {
          setIsFullscreen(!isFullscreen);
        }}
      >
        {isFullscreen ? <AiOutlineShrink /> : <AiOutlineExpandAlt />}
      </button>
    </div>
  );
};

const EventsController: FC<{ onChangeHoveredNode: (hoveredNode: null | string) => void }> = ({
  onChangeHoveredNode,
}) => {
  const { dataset } = useDatasetContext();
  const registerEvents = useRegisterEvents();
  const navigate = useNavigate();

  useEffect(() => {
    registerEvents({
      clickNode: async ({ node }) => {
        const textUnit = await loadTextUnit({ datasetSlug: dataset.slug, textUnitId: node });

        navigate(getTextUnitURL(dataset.slug, textUnit.document.id, textUnit.id));
      },
      clickStage: () => onChangeHoveredNode(null),
      enterNode: ({ node }) => onChangeHoveredNode(node),
      leaveNode: () => onChangeHoveredNode(null),
    });
  }, [dataset.slug, navigate, onChangeHoveredNode, registerEvents]);

  return null;
};

const UMap: FC<{
  positions?: Record<string, TextUnitPosition>;
  highlights?: Set<string>;
  hovered?: string | null;
  rectangle?: [Coordinates, Coordinates] | null;
  onChangeRectangle?: (rectangle: [Coordinates, Coordinates] | null) => void;
}> = ({ positions, highlights, hovered, rectangle, onChangeRectangle }) => {
  const { dataset } = useDatasetContext();
  const [mode, setMode] = useState<'click' | 'marquee'>('click');
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const fullscreenHandle = useFullScreenHandle();
  const asyncState = useAsyncMemo(
    async () =>
      hoveredNode
        ? loadTextUnit({ datasetSlug: dataset.slug, textUnitId: hoveredNode })
        : undefined,
    [hoveredNode],
  );
  const hoveredTextUnit = getAsyncMemoData(asyncState);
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
  const cursor: Property.Cursor = useMemo(
    () => (mode === 'marquee' ? 'crosshair' : hoveredNode ? 'pointer' : 'default'),
    [hoveredNode, mode],
  );

  return (
    <FullScreen handle={fullscreenHandle}>
      <div
        className={cx('projection-chart user-select-none', fullscreenHandle.active && 'fullscreen')}
      >
        {positions ? (
          <SigmaContainer
            graph={graph}
            settings={{ allowInvalidContainer: true, zIndex: true }}
            style={{ cursor }}
          >
            <ReducersController hovered={hovered} highlights={highlights} selected={hoveredNode} />
            {mode === 'click' && <EventsController onChangeHoveredNode={setHoveredNode} />}
            {onChangeRectangle && (
              <MarqueeController
                rectangle={rectangle}
                onChangeRectangle={mode === 'marquee' ? onChangeRectangle : undefined}
              />
            )}
            <Controls
              selectionMode={mode}
              toggleSelectionMode={
                onChangeRectangle
                  ? () => setMode(mode === 'click' ? 'marquee' : 'click')
                  : undefined
              }
              isFullscreen={fullscreenHandle.active}
              setIsFullscreen={() =>
                fullscreenHandle.active ? fullscreenHandle.exit() : fullscreenHandle.enter()
              }
            />
          </SigmaContainer>
        ) : (
          <Loader />
        )}
        <div className="context">
          {mode === 'marquee' && (
            <div className="text-muted p-2 center-all h-100 text-center">
              Click the stage to start selecting a rectangle.
              <br />
              Click again to close the rectangle.
              {!!rectangle && (
                <>
                  <br />
                  Double-click the stage to cancel the current selection.
                </>
              )}
            </div>
          )}
          {mode !== 'marquee' &&
            (hoveredTextUnit ? (
              <div className="position-absolute inset-0 p-2">
                <TextUnitLight datasetSlug={dataset.slug} textUnit={hoveredTextUnit} noLinks />
              </div>
            ) : (
              <div className="text-muted p-2 center-all h-100 text-center">
                <span>
                  Each node is a text unit.
                  <br />
                  Hover a text unit to preview its content.
                  <br />
                  Click a text unit to open it in its document.
                </span>
              </div>
            ))}
        </div>
      </div>
    </FullScreen>
  );
};

export default UMap;
