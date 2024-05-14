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

  const handler = useCallback(async () => {
    if (!isReady || !bottomTarget || allLoaded) return;

    const rect = bottomTarget.getBoundingClientRect();
    const width = window.innerWidth || document.documentElement.clientWidth;
    const height = window.innerHeight || document.documentElement.clientHeight;
    const notVisible = rect.top > height || rect.bottom < 0 || rect.right < 0 || rect.left > width;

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
    }
  }, [allLoaded, bottomTarget, state.data.length, isReady, loadData]);

  useEffect(() => {
    document.addEventListener('scroll', handler, true);
    return () => {
      document.removeEventListener('scroll', handler, true);
    };
  }, [handler]);

  useEffect(() => {
    if (bottomTarget) handler();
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
