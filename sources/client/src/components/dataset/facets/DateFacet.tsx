import { FC, useEffect, useMemo, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { FaRegCheckCircle, FaRegTimesCircle } from 'react-icons/fa';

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
      className="input-group"
      onSubmit={(e) => {
        e.preventDefault();

        if (disabled) return;
        onChange({ min, max });
      }}
    >
      <div className="form-floating">
        <DatePicker
          id={`${id}-min`}
          wrapperClassName="form-control"
          className="border-0"
          placeholderText=" "
          selected={typeof min === 'number' ? new Date(min) : undefined}
          onChange={(date) => setState((s) => ({ ...s, min: date ? +date : undefined }))}
        />
        <label className="text-muted" htmlFor={`${id}-min`}>
          From
        </label>
      </div>
      <div className="form-floating">
        <DatePicker
          id={`${id}-max`}
          wrapperClassName="form-control"
          className="border-0"
          placeholderText=" "
          selected={typeof max === 'number' ? new Date(max) : undefined}
          onChange={(date) => setState((s) => ({ ...s, max: date ? +date : undefined }))}
        />
        <label className="text-muted" htmlFor={`${id}-max`}>
          To
        </label>
      </div>
      <button type="reset" className="btn btn-outline-primary small" onClick={() => onChange({})}>
        <FaRegTimesCircle />
      </button>
      <button type="submit" className="btn btn-outline-success small" disabled={disabled}>
        <FaRegCheckCircle />
      </button>
    </form>
  );
};
