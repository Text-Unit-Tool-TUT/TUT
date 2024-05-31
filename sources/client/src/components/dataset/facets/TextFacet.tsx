import { omit } from 'lodash';
import { FC } from 'react';
import AsyncCreatableSelect from 'react-select/async-creatable';

import { autocomplete } from '../../../core/api';
import { useDatasetContext } from '../../../core/context';
import { FilterState } from '../../../types';

type Option = {
  value: string;
};

export const TextFacet: FC<{
  field: string;
  values?: string[];
  onChange: (newFilter: { values?: string[] }) => void;
  filterState: FilterState;
}> = ({ field, onChange, filterState, values }) => {
  const { dataset } = useDatasetContext();

  return (
    <AsyncCreatableSelect<Option, true>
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
      value={values?.map((v) => ({ value: v }))}
      getOptionLabel={(o) => o.value}
      onChange={(newValues) => onChange({ values: newValues?.map((o) => o.value) })}
      loadOptions={async (inputValue) =>
        await autocomplete({
          includes: inputValue,
          datasetSlug: dataset.slug,
          field,
          query: filterState.query,
          filters: omit(filterState.filters, field),
        })
      }
    />
  );
};
