import { Select } from '@keystone-ui/fields';
import { AlertDialog } from '@keystone-ui/modals';
import { FC, useState } from 'react';

import { DataprepFieldType } from '../../../types';

interface AddFieldModalProps {
  entity: string;
  fields: Array<DataprepFieldType>;
  onSubmit: (field: DataprepFieldType) => void;
  onCancel: () => void;
}
export const AddFieldModal: FC<AddFieldModalProps> = ({ fields, entity, onSubmit, onCancel }) => {
  const [field, setField] = useState<DataprepFieldType | null>(null);
  return (
    <AlertDialog
      isOpen={true}
      tone="active"
      title={`Add a new field  on "${entity}"`}
      actions={{
        confirm: {
          label: 'Add field',
          action: () => {
            if (field) onSubmit(field);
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
          if (field) onSubmit(field);
        }}
      >
        <div className="form-group">
          <label htmlFor="field-name">Field</label>
          <Select
            id="field-name"
            className="flex-grow-1"
            isSearchable={true}
            value={field ? { value: field.id, label: field.id } : null}
            options={fields.map((f) => ({ value: f.id, label: f.id }))}
            onChange={(e) => {
              const csvField = e ? fields.find((f) => f.id === e.value) : null;
              setField(csvField ?? null);
            }}
          />
        </div>
      </form>
    </AlertDialog>
  );
};
