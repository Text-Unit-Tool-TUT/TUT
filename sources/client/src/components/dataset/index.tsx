import { FC, useCallback, useMemo } from 'react';
import { useLocation } from 'react-router';
import { Link } from 'react-router-dom';

import { searchTextUnits } from '../../core/api';
import { useDatasetContext } from '../../core/context';
import { TextUnitEs } from '../../types';
import TextUnitLight from '../data/TextUnitLight';
import NavBar from '../layout/NavBar';
import InfiniteScroll from '../utils/InfiniteList';
import Facets from './Facets';
import Search, { SEARCH_QUERY_KEY } from './Search';
import UMap from './UMap';

const Dataset: FC = () => {
  const { dataset, positionsState } = useDatasetContext();
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const registeredQuery = queryParams.get(SEARCH_QUERY_KEY) || undefined;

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

  const loadResults = useCallback(
    async (from: number) => {
      const { results, total } = await searchTextUnits({
        from,
        datasetSlug: dataset.slug,
        query: registeredQuery || '',
      });
      return { total, data: results };
    },
    [dataset.slug, registeredQuery],
  );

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
          <div className="col-facets rtl px-3 border-right">
            <div className="ltr">
              <h3>Umap representation</h3>
              <UMap positions={positionsState.positions} />
              <br />
              <h3>Facets</h3>
              <Facets filters={{}} />
            </div>
          </div>
          <div className="col-results px-3">
            <section className="row mb-5 px-3">
              <Search datasetSlug={dataset.slug} initialQuery={registeredQuery} />
            </section>
            <InfiniteScroll
              key={registeredQuery}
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
