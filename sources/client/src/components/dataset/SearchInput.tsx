import { useFacetsContext } from '@ouestware/facets-client';
import { FC, useMemo, useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';

const SearchInput: FC = () => {
  const { state, setState } = useFacetsContext();
  const [query, setQuery] = useState<{ text: string }>({ text: state.query || '' });
  const isDisabled = useMemo(() => query.text === state.query, [state.query, query.text]);

  return (
    <form
      action="/"
      className="position-relative"
      onSubmit={(e) => {
        e.preventDefault();
        if (isDisabled) return;
        setState({ ...state, query: query.text });
      }}
    >
      <h1>
        <span className="highlight">Searching for...</span>
      </h1>
      <div className="d-flex flex-row align-items-stretch">
        <input
          type="text"
          className="form-control"
          placeholder="Type to search..."
          value={query.text}
          onChange={(e) => setQuery((state) => ({ ...state, text: e.target.value }))}
        />
        <button
          className="btn btn-primary ms-1"
          type="reset"
          title="Cancel"
          disabled={!query.text}
          onClick={() => {
            setState({ ...state, query: '' });
            setQuery({ text: '' });
          }}
        >
          <FaTimes />
        </button>
        <button className="btn btn-primary ms-1" type="submit" title="Search" disabled={isDisabled}>
          <FaSearch />
        </button>
      </div>
    </form>
  );
};

export default SearchInput;
