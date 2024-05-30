import { FC, useEffect, useMemo, useState } from 'react';
import { FaRegCheckCircle, FaRegTimesCircle } from 'react-icons/fa';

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
      className="input-group"
      onSubmit={(e) => {
        e.preventDefault();

        if (disabled) return;
        onChange({ query });
      }}
    >
      <input
        type="text"
        className="form-control"
        id={`${id}-query`}
        value={query || ''}
        placeholder=" "
        onChange={(e) => setState((s) => ({ ...s, query: e.target.value || undefined }))}
      />
      <button type="reset" className="btn btn-outline-primary small" onClick={() => onChange({})}>
        <FaRegTimesCircle />
      </button>
      <button type="submit" className="btn btn-outline-success small" disabled={disabled}>
        <FaRegCheckCircle />
      </button>
    </form>
  );
};
