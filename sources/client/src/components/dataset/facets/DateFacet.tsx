import { FC, useEffect, useMemo, useState } from 'react';

function cleanDateInput(n: number): Date | undefined {
  return !isNaN(n) ? new Date(n) : undefined;
}

export const DateFacet: FC<{
  id: string;
  min?: Date;
  max?: Date;
  onChange: (newFilter: { min?: Date; max?: Date }) => void;
}> = (props) => {
  const { id, onChange, ...range } = props;
  const [{ min, max }, setState] = useState<{ min?: Date; max?: Date }>({});
  const disabled = useMemo(
    () => min === range.min && max === range.max,
    [max, min, range.max, range.min],
  );

  useEffect(() => {
    setState({ min: range.min, max: range.max });
  }, [range.min, range.max]);

  return (
    <form
      className="d-flex flex-row align-items-stretch"
      onSubmit={(e) => {
        e.preventDefault();

        if (disabled) return;
        onChange({ min, max });
      }}
    >
      <div className="flex-grow-1 flex-shrink-1 me-1">
        <div className="form-floating">
          <input
            type="date"
            step={1}
            className="form-control"
            id={`${id}-min`}
            value={min ? min.toISOString() : ''}
            placeholder=" "
            onChange={(e) =>
              setState((s) => ({ ...s, min: cleanDateInput(e.target.valueAsNumber) }))
            }
          />
          <label htmlFor={`${id}-min`}>From</label>
        </div>
      </div>
      <div className="flex-grow-1 flex-shrink-1 ms-1">
        <div className="form-floating">
          <input
            type="date"
            step={1}
            className="form-control"
            id={`${id}-max`}
            value={max ? max.toISOString() : ''}
            placeholder=" "
            onChange={(e) =>
              setState((s) => ({ ...s, max: cleanDateInput(e.target.valueAsNumber) }))
            }
          />
          <label htmlFor={`${id}-max`}>To</label>
        </div>
      </div>
      <button type="submit" className="btn btn-outline-primary ms-2 small" disabled={disabled}>
        Submit
      </button>
    </form>
  );
};
