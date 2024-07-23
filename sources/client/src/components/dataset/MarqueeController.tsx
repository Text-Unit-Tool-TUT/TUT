import { useRegisterEvents, useSigma } from '@react-sigma/core';
import { pick } from 'lodash';
import { FC, useCallback, useEffect, useState } from 'react';
import { Coordinates } from 'sigma/types';

const MarqueeDisplay: FC<{ firstCorner: Coordinates; lastCorner: Coordinates }> = ({
  firstCorner,
  lastCorner,
}) => {
  const x = Math.min(firstCorner.x, lastCorner.x);
  const y = Math.min(firstCorner.y, lastCorner.y);
  const width = Math.abs(firstCorner.x - lastCorner.x);
  const height = Math.abs(firstCorner.y - lastCorner.y);

  return (
    <div className="marquee position-absolute inset-0">
      <svg width="100%" height="100%">
        <rect
          x={x}
          y={y}
          width={width}
          height={height}
          stroke="grey"
          fill="transparent"
          strokeWidth={2}
          strokeDasharray={6}
        />
      </svg>
    </div>
  );
};
const RectangleDisplay: FC<{ firstCorner: Coordinates; lastCorner: Coordinates }> = ({
  firstCorner,
  lastCorner,
}) => {
  const x = Math.min(firstCorner.x, lastCorner.x);
  const y = Math.min(firstCorner.y, lastCorner.y);
  const width = Math.abs(firstCorner.x - lastCorner.x);
  const height = Math.abs(firstCorner.y - lastCorner.y);

  return (
    <div className="selection-rectangle position-absolute inset-0">
      <svg width="100%" height="100%">
        <rect x={x} y={y} width={width} height={height} fill="#ffffff99" strokeWidth={0} />
      </svg>
    </div>
  );
};

export const MarqueeController: FC<{
  rectangle?: [Coordinates, Coordinates] | null;
  onChangeRectangle?: (rectangle: [Coordinates, Coordinates] | null) => void;
}> = ({ rectangle, onChangeRectangle }) => {
  const sigma = useSigma();
  const registerEvents = useRegisterEvents();
  const [selectionState, setSelectionState] = useState<
    | { type: 'idle' }
    | {
        type: 'marquee';
        ctrlKeyDown: boolean;
        startCorner: Coordinates;
        mouseCorner: Coordinates;
        capturedNodes: string[];
      }
  >({ type: 'idle' });
  const [viewportRectangle, setViewportRectangle] = useState<[Coordinates, Coordinates] | null>(
    null,
  );
  const refreshViewportRectangle = useCallback(() => {
    setViewportRectangle(
      rectangle ? [sigma.graphToViewport(rectangle[0]), sigma.graphToViewport(rectangle[1])] : null,
    );
  }, [rectangle, sigma]);

  const cleanup = useCallback(() => {
    sigma.getCamera().enable();
    setSelectionState({ type: 'idle' });
  }, [sigma]);

  useEffect(() => {
    const keyDownHandler = (e: KeyboardEvent) => {
      if (selectionState.type === 'idle') return;
      if (e.key === 'Escape') cleanup();
      if (e.key === 'Control') {
        setSelectionState((state) => ({ ...state, ctrlKeyDown: true }));
      }
    };
    const keyUpHandler = (e: KeyboardEvent) => {
      if (selectionState.type === 'idle') return;
      if (e.key === 'Control') {
        setSelectionState((state) => ({ ...state, ctrlKeyDown: false }));
      }
    };
    window.document.body.addEventListener('keydown', keyDownHandler);
    window.document.body.addEventListener('keyup', keyUpHandler);
    return () => {
      window.document.body.removeEventListener('keydown', keyDownHandler);
      window.document.body.removeEventListener('keyup', keyUpHandler);
    };
  }, [cleanup, selectionState]);

  useEffect(() => {
    refreshViewportRectangle();
  }, [rectangle, refreshViewportRectangle]);

  useEffect(() => {
    const handleResize = () => {
      refreshViewportRectangle();
    };
    sigma.addListener('resize', handleResize);
    return () => {
      sigma.removeListener('resize', handleResize);
    };
  }, [refreshViewportRectangle, sigma]);

  useEffect(() => {
    registerEvents({
      beforeRender() {
        refreshViewportRectangle();
      },
      mousemovebody: (e) => {
        if (selectionState.type === 'marquee') {
          const mousePosition = pick(e, 'x', 'y') as Coordinates;

          const graph = sigma.getGraph();
          const start = sigma.viewportToGraph(selectionState.startCorner);
          const end = sigma.viewportToGraph(mousePosition);

          const minX = Math.min(start.x, end.x);
          const minY = Math.min(start.y, end.y);
          const maxX = Math.max(start.x, end.x);
          const maxY = Math.max(start.y, end.y);

          const capturedNodes = graph.filterNodes((node, { x, y }) => {
            const size = sigma.getNodeDisplayData(node)!.size as number;
            return !(x + size < minX || x - size > maxX || y + size < minY || y - size > maxY);
          });

          setSelectionState({
            ...selectionState,
            mouseCorner: mousePosition,
            capturedNodes,
          });
        }
      },
      doubleClickStage: (e) => {
        if (!onChangeRectangle) return;

        e.preventSigmaDefault();
        setSelectionState({ type: 'idle' });
        onChangeRectangle(null);
      },
      clickStage: (e) => {
        if (!onChangeRectangle) return;
        e.preventSigmaDefault();

        if (selectionState.type === 'idle') {
          const mousePosition: Coordinates = pick(e.event, 'x', 'y');

          setSelectionState({
            type: 'marquee',
            startCorner: mousePosition,
            mouseCorner: mousePosition,
            ctrlKeyDown: e.event.original.ctrlKey,
            capturedNodes: [],
          });
          sigma.getCamera().disable();
        }
      },
      click: () => {
        if (onChangeRectangle && selectionState.type !== 'idle') {
          onChangeRectangle([
            sigma.viewportToGraph(selectionState.startCorner),
            sigma.viewportToGraph(selectionState.mouseCorner),
          ]);
          cleanup();
        }
      },
    });
  }, [registerEvents, sigma, selectionState, cleanup, onChangeRectangle, refreshViewportRectangle]);

  return (
    <>
      {viewportRectangle && (
        <RectangleDisplay firstCorner={viewportRectangle[0]} lastCorner={viewportRectangle[1]} />
      )}
      {selectionState.type === 'marquee' ? (
        <MarqueeDisplay
          firstCorner={selectionState.startCorner}
          lastCorner={selectionState.mouseCorner}
        />
      ) : null}
    </>
  );
};
