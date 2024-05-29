import { FC, useEffect, useMemo, useState } from 'react';

export const ContentFacet: FC<{
  id: string;
  query?: string;
  onChange: (newFilter: { query?: string }) => void;
}> = (props) => {
  const { id, onChange, query: propQuery } = props;
  const [{ query }, setState] = useState<{ query?: string }>({});
  const disabled = useMemo(() => query === propQuery, [propQuery, query]);

  useEffect(() => {
    setState({ query: propQuery });
  }, [propQuery]);

  return (
    <form
      className="d-flex flex-row align-items-stretch"
      onSubmit={(e) => {
        e.preventDefault();

        if (disabled) return;
        onChange({ query });
      }}
    >
      <div className="flex-grow-1 flex-shrink-1 me-1">
        <div className="form-floating">
          <input
            type="text"
            className="form-control"
            id={`${id}-query`}
            value={query || ''}
            placeholder=" "
            onChange={(e) => setState((s) => ({ ...s, query: e.target.value || undefined }))}
          />
          <label htmlFor={`${id}-query`}>Query</label>
        </div>
      </div>
      <button type="submit" className="btn btn-outline-primary ms-2 small" disabled={disabled}>
        Submit
      </button>
    </form>
  );
};
