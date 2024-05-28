import { FC, useCallback, useMemo } from 'react';
import { useLocation, useParams } from 'react-router';
import { Link } from 'react-router-dom';

import { searchTextUnits } from '../../core/api';
import { TextUnitEs } from '../../types';
import TextUnitLight from '../data/TextUnitLight';
import NavBar from '../layout/NavBar';
import InfiniteScroll from '../utils/InfiniteList';
import Search, { SEARCH_QUERY_KEY } from './Search';

const Dataset: FC = () => {
  const { datasetSlug = '' } = useParams();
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
        return <TextUnitLight datasetSlug={datasetSlug} textUnit={data} />;
      },
    [datasetSlug],
  );

  const loadResults = useCallback(
    async (from: number) => {
      const { results, total } = await searchTextUnits({
        from,
        datasetSlug,
        query: registeredQuery || '',
      });
      return { total, data: results };
    },
    [datasetSlug, registeredQuery],
  );

  return (
    <>
      <NavBar />

      <header className="container my-4">
        <nav aria-label="breadcrumb">
          <ol className="breadcrumb">
            <li className="breadcrumb-item">
              <Link to="/">root</Link>
            </li>
            <li className="breadcrumb-item active" aria-current="page">
              {datasetSlug}
            </li>
          </ol>
        </nav>
      </header>

      <main className="container">
        <section className="row mb-5">
          <Search datasetSlug={datasetSlug} initialQuery={registeredQuery} />
        </section>

        <InfiniteScroll
          key={registeredQuery}
          list={List}
          bottom={ListBottom}
          element={ListElement}
          loadData={loadResults}
        />
      </main>
    </>
  );
};

export default Dataset;
