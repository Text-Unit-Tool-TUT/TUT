import { ComponentType, JSX, useCallback, useEffect, useMemo, useState } from 'react';

import { wait } from '../../utils/promises';

function InfiniteScroll<T, ElementProps extends Record<string, unknown>>({
  list,
  bottom,
  element,
  loadData,
  elementProps,
}: {
  list: ComponentType<{ children: JSX.Element[] }>;
  bottom: ComponentType;
  element: ComponentType<{ data: T } & ElementProps>;
  loadData: (from: number) => Promise<{ data: T[]; total: number }>;
  elementProps?: ElementProps;
}) {
  const ListComponent = list;
  const BottomComponent = bottom;
  const ElementComponent = element;

  const [bottomTarget, setBottomTarget] = useState<HTMLDivElement | null>(null);
  const [isReady, setIsReady] = useState(true);
  const [state, setState] = useState<{ data: T[]; total: number | null }>({
    data: [],
    total: null,
  });
  const allLoaded = useMemo(
    () => state.total !== null && state.data.length >= state.total,
    [state.data.length, state.total],
  );

  const checkScroll = useCallback(async () => {
    if (!isReady || !bottomTarget || allLoaded) return;

    let timeoutId: number | undefined;
    const rect = bottomTarget.getBoundingClientRect();
    const height = window.innerHeight || document.documentElement.clientHeight;
    const notVisible = !rect.height || rect.top > height || rect.bottom < 0;

    if (!notVisible) {
      setIsReady(false);

      const res = await loadData(state.data.length);
      setState((state) => ({
        ...state,
        total: res.total,
        data: state.data.concat(res.data),
      }));
      await wait();
      setIsReady(true);
      timeoutId = window.setTimeout(() => checkScroll(), 0);
    }

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [allLoaded, bottomTarget, state.data.length, isReady, loadData]);

  useEffect(() => {
    document.addEventListener('scroll', checkScroll, true);
    return () => {
      document.removeEventListener('scroll', checkScroll, true);
    };
  }, [checkScroll]);

  useEffect(() => {
    if (bottomTarget) checkScroll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [bottomTarget]);

  return (
    <>
      <ListComponent>
        {state.data.map((row, i) => (
          <ElementComponent key={i} data={row} {...((elementProps || {}) as ElementProps)} />
        ))}
      </ListComponent>
      {!allLoaded && (
        <div ref={setBottomTarget}>
          <BottomComponent />
        </div>
      )}
    </>
  );
}

export default InfiniteScroll;
