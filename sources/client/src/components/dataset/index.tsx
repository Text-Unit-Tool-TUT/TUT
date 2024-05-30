import { FC, useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { searchTextUnits } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { getDatasetURL } from '../../core/router';
import { TextUnitEs } from '../../types';
import { searchToState, stateToSearch } from '../../utils/queries';
import TextUnitLight from '../data/TextUnitLight';
import NavBar from '../layout/NavBar';
import InfiniteScroll from '../utils/InfiniteList';
import Facets from './Facets';
import Search from './Search';
import UMap from './UMap';

const Dataset: FC = () => {
  const { dataset, facets, positionsState } = useDatasetContext();
  const { search } = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(search);
  const [state, setState] = useState(searchToState(queryParams, facets));

  // Infinite list related components:
  const List = useMemo(
    () =>
      function List({ children }: { children: JSX.Element[] }) {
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
        return <TextUnitLight datasetSlug={dataset.slug} textUnit={data} />;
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
      });
      return { total, data: results };
    },
    [dataset.slug, state.filters, state.query],
  );

  useEffect(() => {
    const newSearch = stateToSearch(state).toString();
    if (newSearch !== search) navigate(getDatasetURL(dataset.slug, newSearch));
  }, [dataset.slug, navigate, search, state, state.filters]);

  return (
    <>
      <NavBar fluid />

      <header className="container-fluid my-4">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/">root</Link>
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
              <h3>Umap representation</h3>
              <UMap positions={positionsState.positions} />
              <br />
              <h3>Facets</h3>
              <Facets
                facets={facets}
                filters={state.filters || {}}
                onChange={(filters) => setState((s) => ({ ...s, filters }))}
              />
            </div>
          </div>
          <div className="col-results px-3 pb-3">
            <section className="row mb-5 px-3">
              <Search
                initialQuery={state.query}
                onChange={(query) => setState((s) => ({ ...s, query }))}
              />
            </section>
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

export default Dataset;
