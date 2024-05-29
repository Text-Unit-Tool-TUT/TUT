import { FC, useEffect, useMemo, useState } from 'react';

function cleanNumberInput(v: string): number | undefined {
  const n = +v;
  return v && !isNaN(n) ? n : undefined;
}

export const NumberFacet: FC<{
  id: string;
  min?: number;
  max?: number;
  step?: number;
  onChange: (newFilter: { min?: number; max?: number }) => void;
}> = (props) => {
  const { id, step, onChange, ...range } = props;
  const [{ min, max }, setState] = useState<{ min?: number; max?: number }>({});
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
            type="text"
            step={step}
            className="form-control"
            id={`${id}-min`}
            value={typeof min === 'number' ? min : ''}
            placeholder=" "
            onChange={(e) => setState((s) => ({ ...s, min: cleanNumberInput(e.target.value) }))}
          />
          <label htmlFor={`${id}-min`}>From</label>
        </div>
      </div>
      <div className="flex-grow-1 flex-shrink-1 ms-1">
        <div className="form-floating">
          <input
            type="text"
            step={step}
            className="form-control"
            id={`${id}-max`}
            value={typeof max === 'number' ? max : ''}
            placeholder=" "
            onChange={(e) => setState((s) => ({ ...s, max: cleanNumberInput(e.target.value) }))}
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
