import { FC, useEffect, useMemo, useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useNavigate } from 'react-router';

export const SEARCH_QUERY_KEY = 'q';

const Search: FC<{ datasetSlug: string; initialQuery?: string }> = ({
  datasetSlug,
  initialQuery = '',
}) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState<{ text: string }>({ text: initialQuery });
  const isDisabled = useMemo(() => !query.text, [query]);

  useEffect(() => {
    setQuery({ text: initialQuery });
  }, [initialQuery]);

  return (
    <form
      action="/"
      className="position-relative"
      onSubmit={(e) => {
        e.preventDefault();

        if (isDisabled) return;

        navigate(`/${datasetSlug}/?${SEARCH_QUERY_KEY}=${encodeURIComponent(query.text)}`);
      }}
    >
      <h1>
        <span className="highlight">Searching for...</span>
      </h1>
      <div className="d-flex flex-row align-items-stretch">
        <input
          type="text"
          className="form-control"
          placeholder="Lorem, ipsum, dolor sit amet..."
          value={query.text}
          onChange={(e) => setQuery((state) => ({ ...state, text: e.target.value }))}
        />
        <button
          className="btn btn-primary ms-1"
          type="reset"
          title="Cancel"
          disabled={!query.text && !initialQuery}
          onClick={() => {
            navigate(`/`);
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

export default Search;
