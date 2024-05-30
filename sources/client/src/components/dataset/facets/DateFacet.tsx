import { FC, useEffect, useMemo, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

export const DateFacet: FC<{
  id: string;
  min?: number;
  max?: number;
  onChange: (newFilter: { min?: number; max?: number }) => void;
}> = (props) => {
  const { id, onChange, ...range } = props;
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
          <DatePicker
            id={`${id}-min`}
            wrapperClassName="form-control"
            className="border-0"
            placeholderText=" "
            selected={typeof min === 'number' ? new Date(min) : undefined}
            onChange={(date) => setState((s) => ({ ...s, min: date ? +date : undefined }))}
          />
          <label htmlFor={`${id}-min`}>From</label>
        </div>
      </div>
      <div className="flex-grow-1 flex-shrink-1 ms-1">
        <div className="form-floating">
          <DatePicker
            id={`${id}-max`}
            wrapperClassName="form-control"
            className="border-0"
            placeholderText=" "
            selected={typeof max === 'number' ? new Date(max) : undefined}
            onChange={(date) => setState((s) => ({ ...s, max: date ? +date : undefined }))}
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
