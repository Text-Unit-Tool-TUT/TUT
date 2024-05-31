import { isEqual } from 'lodash';
import { FC, useEffect, useMemo, useState } from 'react';
import { FaRegCheckCircle, FaRegTimesCircle } from 'react-icons/fa';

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
      className="input-group"
      onSubmit={(e) => {
        e.preventDefault();

        if (disabled) return;
        onChange({ values });
      }}
    >
      <input
        type="text"
        className="form-control"
        id={`${id}-query`}
        value={(values || []).join(', ')}
        placeholder=" "
        onChange={(e) =>
          setState((s) => ({ ...s, values: e.target.value.split(', ').filter((v) => !!v) }))
        }
      />
      <button
        type="reset"
        className="btn btn-outline-primary small"
        onClick={() => onChange({ values: [] })}
      >
        <FaRegTimesCircle />
      </button>
      <button type="submit" className="btn btn-outline-success small" disabled={disabled}>
        <FaRegCheckCircle />
      </button>
    </form>
  );
};
