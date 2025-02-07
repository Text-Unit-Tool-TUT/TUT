import { Select } from '@keystone-ui/fields';
import { AlertDialog } from '@keystone-ui/modals';
import { slugify } from '@ouestware/type-utils';
import { FC, useCallback, useState } from 'react';

import { DataprepFieldType, MANDATORY_MODEL_FIELDS, ModelNameType } from '../../../types';

interface AddFieldModalProps {
  entity: ModelNameType;
  fields: Array<DataprepFieldType>;
  onSubmit: (field: DataprepFieldType) => void;
  onCancel: () => void;
}
export const AddFieldModal: FC<AddFieldModalProps> = ({ fields, entity, onSubmit, onCancel }) => {
  const [field, setField] = useState<DataprepFieldType | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submitField = useCallback(
    (field: DataprepFieldType | null) => {
      setError(null);
      if (field) {
        if (MANDATORY_MODEL_FIELDS[entity].includes(slugify(field.id))) {
          setError(`Field can't be added as an extra field, name ${field.id} is reserved`);
        } else {
          onSubmit(field);
        }
      }
    },
    [onSubmit, entity],
  );
  return (
    <AlertDialog
      isOpen={true}
      tone="active"
      title={`Add a new field  on "${entity}"`}
      actions={{
        confirm: {
          label: 'Add field',
          action: () => {
            if (field) submitField(field);
          },
        },
        cancel: {
          label: 'Cancel',
          action: onCancel,
        },
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          e.stopPropagation();
          submitField(field);
        }}
      >
        {error && <p className="text-danger text-center">{error}</p>}
        <div className="form-group">
          <label htmlFor="field-name">Field</label>
          <Select
            id="field-name"
            className="flex-grow-1"
            isSearchable={true}
            value={field ? { value: field.id, label: field.id } : null}
            options={fields.map((f) => ({
              value: f.id,
              label: f.id,
            }))}
            onChange={(e) => {
              setError(null);
              const csvField = e ? fields.find((f) => f.id === e.value) : null;
              setField(csvField ?? null);
            }}
          />
        </div>
      </form>
    </AlertDialog>
  );
};
