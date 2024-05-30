import { isEqual } from 'lodash';
import { FC, useEffect, useMemo, useState } from 'react';

export const TextFacet: FC<{
  id: string;
  values?: string[];
  onChange: (newFilter: { values?: string[] }) => void;
}> = (props) => {
  const { id, onChange, values: propValues } = props;
  const [{ values }, setState] = useState<{ values?: string[] }>({});
  const disabled = useMemo(
    () => isEqual(new Set(values), new Set(propValues)),
    [propValues, values],
  );

  useEffect(() => {
    setState({ values: propValues });
  }, [propValues]);

  return (
    <form
      className="d-flex flex-row align-items-stretch"
      onSubmit={(e) => {
        e.preventDefault();

        if (disabled) return;
        onChange({ values });
      }}
    >
      <div className="flex-grow-1 flex-shrink-1 me-1">
        <div className="form-floating">
          <input
            type="text"
            className="form-control"
            id={`${id}-query`}
            value={(values || []).join(', ')}
            placeholder=" "
            onChange={(e) => setState((s) => ({ ...s, values: e.target.value.split(', ') }))}
          />
          <label htmlFor={`${id}-query`}>Values (joined by comas)</label>
        </div>
      </div>
      <button type="submit" className="btn btn-outline-primary ms-2 small" disabled={disabled}>
        Submit
      </button>
    </form>
  );
};
