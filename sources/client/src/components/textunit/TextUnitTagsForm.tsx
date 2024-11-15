import { Spinner } from '@ouestware/loaders';
import { FC, useCallback, useEffect, useState } from 'react';
import AsyncSelect from 'react-select/async';

import { textUnitTagsSearch, textUnitTagsUpdate } from '../../core/api';
import { useAuth } from '../../core/auth';
import { useNotifications } from '../../core/notifications';
import { TextUnitTagsProps } from './TextUnitTags';

export const TextUnitTagsForm: FC<TextUnitTagsProps & { onClose: (tags?: string[]) => void }> = ({
  textUnit,
  datasetSlug,
  onClose,
}) => {
  const { notify } = useNotifications();
  const { user } = useAuth();
  const [values, setValues] = useState<Array<{ value: string; label: string }>>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setValues(textUnit.tags.map((t) => ({ value: t, label: t })));
    setError(null);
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
          setLoading(false);
          setError(null);
          if (!user) throw new Error('You must be logged to update tags');
          const newTags = values.map((t) => t.value);
          await textUnitTagsUpdate(datasetSlug, textUnit.id, newTags);
          notify({ type: 'success', text: `Tags has been updated` });
          onClose(newTags);
        } catch (e) {
          const message = `Failed to save tags : ${(e as Error).message}`;
          setError(message);
          notify({
            type: 'error',
            text: message,
          });
        } finally {
          setLoading(false);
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
      {error && <p className="text-danger">{error}</p>}
      <div className="mt-1 float-end">
        <button
          className={'btn btn-sm btn-outline-danger me-1'}
          title="Cancel"
          onClick={() => onClose()}
        >
          Cancel
        </button>
        <button type="submit" disabled={loading} className={'btn btn-sm btn-success'} title="Save">
          {loading && <Spinner className="spinner-border-sm" />} Save
        </button>
      </div>
    </form>
  );
};
