import { FC, useCallback, useEffect, useState } from 'react';
import AsyncSelect from 'react-select/async';

import { textUnitTagsSearch, textUnitTagsUpdate } from '../../core/api';
import { useNotifications } from '../../core/notifications';
import { TextUnitTagsProps } from './TextUnitTags';

export const TextUnitTagsForm: FC<TextUnitTagsProps & { onClose: (tags?: string[]) => void }> = ({
  textUnit,
  datasetSlug,
  onClose,
}) => {
  const { notify } = useNotifications();
  const [values, setValues] = useState<Array<{ value: string; label: string }>>([]);

  useEffect(() => {
    setValues(textUnit.tags.map((t) => ({ value: t, label: t })));
  }, [textUnit, datasetSlug]);

  const searchOptions = useCallback(
    async (input: string) => {
      const tags = await textUnitTagsSearch(datasetSlug, input);
      return [
        ...tags.map((t) => ({ value: t, label: t })).filter((e) => e.value !== input),
        { value: input, label: input },
      ];
    },
    [datasetSlug],
  );

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        try {
          const newTags = values.map((t) => t.value);
          await textUnitTagsUpdate(datasetSlug, textUnit.id, newTags);
          notify({ type: 'success', text: `Tags has been updated` });
          onClose(newTags);
        } catch (e) {
          notify({
            type: 'error',
            text: `Failed to save tags : ${(e as Error).message}`,
          });
        }
      }}
    >
      <AsyncSelect
        isMulti
        value={values}
        loadOptions={searchOptions}
        onChange={(e) => {
          setValues([...e]);
        }}
      />
      <div className="mt-1 float-end">
        <button
          className={'btn btn-sm btn-outline-danger me-1'}
          title="Cancel"
          onClick={() => onClose()}
        >
          Cancel
        </button>
        <button type="submit" className={'btn btn-sm btn-success'} title="Save">
          Save
        </button>
      </div>
    </form>
  );
};
