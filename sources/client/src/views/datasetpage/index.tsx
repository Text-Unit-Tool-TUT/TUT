import { FiltersState } from '@ouestware/facets';
import { Facet, FacetsRoot, searchToState, stateToSearch } from '@ouestware/facets-client';
import { getAsyncMemoData, useAsyncMemo } from '@ouestware/hooks';
import { InfiniteScroll } from '@ouestware/infinite-scroll';
import { isNil, omit } from 'lodash';
import { FC, ReactNode, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FaHome } from 'react-icons/fa';
import { LuBotMessageSquare } from 'react-icons/lu';
import { VscGraphScatter } from 'react-icons/vsc';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { Breadcrumb } from '../../components/Breadcrumb';
import { Facets } from '../../components/dataset/Facets';
import SearchInput from '../../components/dataset/SearchInput';
import UMap from '../../components/dataset/UMap';
import NavBar from '../../components/layout/NavBar';
import { TextUnit } from '../../components/textunit/TextUnit';
import { autocomplete, getAllTextUnitsIDs, searchTextUnits } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import { TextUnitEs } from '../../types';

const EMBEDDINGS_FIELD = 'embedding';

const DatasetPage: FC = () => {
  const { dataset, facets, positionsState } = useDatasetContext();
  const { pathname, search } = useLocation();
  const navigate = useNavigate();
  const timeoutIdRef = useRef<NodeJS.Timeout | null>(null);

  const [state, setState] = useState(searchToState(new URLSearchParams(search), facets));
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const embeddingsFilter = useMemo(() => (state.filters || {})[EMBEDDINGS_FIELD], [state]);

  /**
   * Changing the url when the search changes.
   */
  useEffect(() => {
    if (!facets.length) return;
    const newSearch = stateToSearch(state).toString();
    if (newSearch !== search.substring(1)) {
      navigate(pathname + (newSearch ? '?' + newSearch : ''), { replace: true });
    }
  }, [dataset.id, facets, navigate, search, pathname, state]);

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
            onMouseEnter={() => {
              if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);
              timeoutIdRef.current = setTimeout(() => {
                setHoveredItem(data.id);
              }, 150);
            }}
            onMouseLeave={() => {
              if (timeoutIdRef.current) clearTimeout(timeoutIdRef.current);
              setHoveredItem(null);
            }}
          >
            <TextUnit className="mb-4" datasetSlug={dataset.slug} textUnit={data} />
          </div>
        );
      },
    [dataset.slug, timeoutIdRef],
  );

  const TopSearchElement = useMemo(
    () =>
      function TopSearchElement({ total }: { total?: number | null }) {
        return (
          <>
            {!isNil(total) && total > 0 && (
              <>
                <p className="fs-5 mb-0">
                  {total}{' '}
                  {(total > 1 ? dataset.textUnitLabelPlural : dataset.textUnitLabel).toLowerCase()}
                </p>
                {dataset.ragFeature && (
                  <Link
                    to={`/${dataset.slug}/chatbot${search}`}
                    className="fst-italic text-end d-block sticky-top bg-body mb-5"
                  >
                    <LuBotMessageSquare size="1.5rem" className="me-1" />
                    Ask questions about those documents
                  </Link>
                )}
              </>
            )}
            {!isNil(total) && total === 0 && <p>No result</p>}
          </>
        );
      },
    [dataset, search],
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

  const facetAutoComplete = useCallback(
    (facet: Facet, state: FiltersState, includes?: string) => {
      return autocomplete({
        field: facet.id,
        datasetSlug: dataset.slug,
        query: state.query,
        includes,
        filters: state.filters,
      });
    },
    [dataset.slug],
  );

  const facetHistogram = useCallback(
    async (facet: Facet, state: FiltersState) => {
      return await autocomplete({
        field: facet.id,
        datasetSlug: dataset.slug,
        query: state.query,
        filters: state.filters,
      });
    },
    [dataset.slug],
  );

  return (
    <>
      <NavBar fluid />

      <header className="container-fluid my-4">
        <Breadcrumb
          items={[
            { url: '/', content: <FaHome />, title: 'TUT Welcome' },
            { url: getDatasetURL(dataset.slug), content: dataset.name },
          ]}
        />
      </header>

      <FacetsRoot
        filtersState={state}
        onFiltersStateChange={setState}
        portalId="portal-root"
        autocomplete={facetAutoComplete}
        loadHistogram={facetHistogram}
        classNames={{
          resetButton: 'btn-outline-dark',
          submitButton: 'btn-outline-dark',
        }}
      >
        <main className="container-fluid px-0">
          <div className="search-layout">
            <div className="col-facets px-3 border-right pb-5">
              {positionsState.type === 'loading' ||
                (Object.keys(positionsState.positions).length > 0 && (
                  <div>
                    <h3 className="fs-5 border-bottom py-3  d-flex flex-row align-items-center">
                      <span className="flex-grow-1">
                        <VscGraphScatter className="me-2 text-primary" /> Umap
                      </span>
                    </h3>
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
                  </div>
                ))}

              <div>
                <Facets />
              </div>
            </div>
            <div className="col-results px-3 pb-3">
              <section className="row mb-5">
                <SearchInput />
              </section>

              <InfiniteScroll
                key={search}
                top={TopSearchElement}
                list={List}
                bottom={ListBottom}
                element={ListElement}
                loadData={loadResults}
              />
            </div>
          </div>
        </main>
      </FacetsRoot>
    </>
  );
};

export default DatasetPage;
