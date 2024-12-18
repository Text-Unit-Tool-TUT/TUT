import { omit } from 'lodash';
import { FC, ReactNode, useCallback, useEffect, useMemo, useState } from 'react';
import { FaHome } from 'react-icons/fa';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import InfiniteScroll from '../../components/InfiniteList';
import Facets from '../../components/dataset/Facets';
import Search from '../../components/dataset/Search';
import UMap from '../../components/dataset/UMap';
import NavBar from '../../components/layout/NavBar';
import { TextUnit } from '../../components/textunit/TextUnit';
import { getAllTextUnitsIDs, searchTextUnits } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import { getAsyncMemoData, useAsyncMemo } from '../../hooks/useAsyncMemo';
import { TextUnitEs } from '../../types';
import { searchToState, stateToSearch } from '../../utils/queries';

const EMBEDDINGS_FIELD = 'embedding';

const DatasetPage: FC = () => {
  const { dataset, facets, positionsState } = useDatasetContext();
  const { search } = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(search);
  const [state, setState] = useState(searchToState(queryParams, facets));
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const embeddingsFilter = useMemo(() => (state.filters || {})[EMBEDDINGS_FIELD], [state]);

  // Infinite list related components:
  const List = useMemo(
    () =>
      function List({ children }: { children: ReactNode[] }) {
        return <section className="row">{children}</section>;
      },
    [],
  );
  const ListBottom = useMemo(
    () =>
      function ListBottom() {
        return (
          <div className="d-flex align-items-center justify-content-center p-3">Loading...</div>
        );
      },
    [],
  );
  const ListElement = useMemo(
    () =>
      function ListElement({ data }: { data: TextUnitEs }) {
        return (
          <div
            onMouseEnter={() => setHoveredItem(data.id)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <TextUnit className="mb-4" datasetSlug={dataset.slug} textUnit={data} />
          </div>
        );
      },
    [dataset.slug],
  );

  // Infinite list loader:
  const loadResults = useCallback(
    async (from: number) => {
      const { results, total } = await searchTextUnits({
        from,
        datasetSlug: dataset.slug,
        query: state.query,
        filters: state.filters,
        onlyIDs: false,
      });
      return { total, data: results as TextUnitEs[] };
    },
    [dataset.slug, state.filters, state.query],
  );

  // Other loader:
  const idsState = useAsyncMemo(async () => {
    const { ids, total } = await getAllTextUnitsIDs({
      datasetSlug: dataset.slug,
      query: state.query,
      filters: state.filters,
    });
    return {
      idsSet: new Set(ids),
      total,
    };
  }, [dataset.slug, state.filters, state.query]);
  const idsData = getAsyncMemoData(idsState);

  useEffect(() => {
    const newSearch = stateToSearch(state).toString();
    if (newSearch !== search) navigate(getDatasetURL(dataset.slug, newSearch), { replace: true });
  }, [dataset.slug, navigate, search, state, state.filters]);

  return (
    <>
      <NavBar fluid />

      <header className="container-fluid my-4">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/" title="TUT Welcome">
                <FaHome />
              </Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {dataset.name}
            </li>
          </ol>
        </nav>
      </header>

      <main className="container-fluid px-0">
        <div className="search-layout">
          <div className="col-facets rtl px-3 border-right pb-5">
            <div className="ltr">
              {positionsState.type === 'loading' ||
                (Object.keys(positionsState.positions).length > 0 && (
                  <>
                    <h3>Umap representation</h3>
                    <UMap
                      positions={positionsState.positions}
                      highlights={idsData && idsData.idsSet}
                      hovered={hoveredItem}
                      rectangle={
                        embeddingsFilter?.type === 'boundingBox'
                          ? [
                              { x: embeddingsFilter.topLeft[0], y: embeddingsFilter.topLeft[1] },
                              {
                                x: embeddingsFilter.bottomRight[0],
                                y: embeddingsFilter.bottomRight[1],
                              },
                            ]
                          : null
                      }
                      onChangeRectangle={(rectangle) => {
                        setState((state) => ({
                          ...state,
                          filters: rectangle
                            ? {
                                ...state.filters,
                                [EMBEDDINGS_FIELD]: {
                                  type: 'boundingBox',
                                  topLeft: [rectangle[0].x, rectangle[0].y],
                                  bottomRight: [rectangle[1].x, rectangle[1].y],
                                },
                              }
                            : omit(state.filters, EMBEDDINGS_FIELD),
                        }));
                      }}
                    />
                    <br />
                  </>
                ))}
              <h3>Facets</h3>
              <Facets
                facets={facets}
                filterState={state}
                onChange={(filters) => setState((s) => ({ ...s, filters }))}
              />
            </div>
          </div>
          <div className="col-results px-3 pb-3">
            <section className="row mb-5">
              <Search
                initialQuery={state.query}
                onChange={(query) => setState((s) => ({ ...s, query }))}
              />
            </section>
            {idsData && (
              <p className="fs-5">
                {idsData.total}{' '}
                {(idsData.total > 1
                  ? dataset.textUnitLabelPlural
                  : dataset.textUnitLabel
                ).toLowerCase()}
              </p>
            )}
            <InfiniteScroll
              key={search}
              list={List}
              bottom={ListBottom}
              element={ListElement}
              loadData={loadResults}
            />
          </div>
        </div>
      </main>
    </>
  );
};

export default DatasetPage;
