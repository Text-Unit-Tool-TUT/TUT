import cx from 'classnames';
import { omit } from 'lodash';
import { FC } from 'react';
import { OptionProps, components } from 'react-select';
import AsyncSelect from 'react-select/async';

import { autocomplete } from '../../../core/api';
import { useDatasetContext } from '../../../core/context';
import { FilterState } from '../../../types';

type Option = { type: 'value' | 'message'; value: string };

const OptionComponent = ({ data, ...innerProps }: OptionProps<Option, true>) => {
  return (
    <components.Option
      {...innerProps}
      data={data}
      isDisabled={data.type === 'message'}
      className={cx(
        'rounded',
        innerProps.isFocused && 'focus',
        data.type === 'message' ? 'text-muted fst-italic' : 'hoverable',
      )}
    >
      <div className={cx('d-flex')}>{data.value}</div>
    </components.Option>
  );
};

export const TextFacet: FC<{
  field: string;
  values?: string[];
  onChange: (newFilter: { values?: string[] }) => void;
  filterState: FilterState;
}> = ({ field, onChange, filterState, values }) => {
  const { dataset } = useDatasetContext();

  return (
    <AsyncSelect<Option, true>
      isMulti
      isClearable
      defaultOptions
      placeholder="Start typing to see suggestions..."
      id={`${field}-query`}
      className="form-control p-0 border-0"
      classNames={{
        control: () => 'm-0 rounded-end-0 rounded-start-2',
      }}
      styles={{
        menu: (style) => ({ ...style, zIndex: 1080 }),
      }}
      components={{
        Option: OptionComponent,
      }}
      getOptionLabel={(o) => o.value}
      value={values?.map((v) => ({ type: 'value', value: v }))}
      onChange={(newValues) => {
        onChange({
          values: newValues?.filter((o) => o.type === 'value').map((o) => o.value),
        });
      }}
      loadOptions={async (inputValue) => {
        console.log(inputValue);
        const data = await autocomplete({
          includes: inputValue,
          datasetSlug: dataset.slug,
          field,
          query: filterState.query,
          filters: omit(filterState.filters, field),
          size: 10,
        });
        const otherCount = data.total - data.values.length;
        const values = [
          ...(data.values.find((o) => o.value === inputValue)
            ? []
            : inputValue !== ''
              ? [{ type: 'value', value: inputValue } as Option]
              : []),
          ...data.values.map((o) => ({ type: 'value', value: o.value }) as Option),
        ];
        if (otherCount > 1) {
          return [...values, { type: 'message', value: `${otherCount} other results` }];
        } else if (otherCount === 1) {
          return [...values, { type: 'message', value: `one other result` }];
        } else {
          return values;
        }
      }}
    />
  );
};
