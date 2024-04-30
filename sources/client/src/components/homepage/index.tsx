import { FC, useEffect, useState } from 'react';
import { useLocation, useParams } from 'react-router';

import { useAppContext } from '../../core/context';
import { searchTextsUnits } from '../../core/elastic';
import { TextUnit } from '../../types';
import TextUnitLight from '../data/TextUnitLight';
import Search, { SEARCH_QUERY_KEY } from './Search';

const Index: FC = () => {
  const { dataset = '' } = useParams();
  const { esClient } = useAppContext();
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);
  const registeredQuery = queryParams.get(SEARCH_QUERY_KEY) || undefined;
  const [state, setState] = useState<
    | { type: 'idle' }
    | { type: 'loading' }
    | { type: 'data'; data: TextUnit[] }
    | { type: 'error'; error?: string }
  >({ type: 'idle' });

  useEffect(() => {
    if (registeredQuery && dataset) {
      setState({ type: 'loading' });
      searchTextsUnits(esClient, { dataset, query: registeredQuery })
        .then((units) => {
          setState({ type: 'data', data: units });
        })
        .catch((e: Error) => {
          setState({ type: 'error', error: e.message });
        });
    } else {
      setState({ type: 'idle' });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [registeredQuery]);

  return (
    <main className="container">
      <section className="row mb-5">
        <Search dataset={dataset} initialQuery={registeredQuery} />
      </section>

      {state.type === 'data' && (
        <section className="row">
          {state.data.map((unit) => (
            <TextUnitLight key={unit.id} dataset={dataset} textUnit={unit} />
          ))}
        </section>
      )}
    </main>
  );
};

export default Index;
