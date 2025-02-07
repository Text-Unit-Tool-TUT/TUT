import { Button } from '@keystone-ui/button';
import { Select } from '@keystone-ui/fields';
import { useToasts } from '@keystone-ui/toast';
import { FC, useMemo, useState } from 'react';
import { GoPlusCircle, GoTrash } from 'react-icons/go';

import { TableToTUTState } from '../../../../admin/pages/table-to-tut';
import { DataprepFieldType, ModelNameType, ModelTypeDefinition } from '../../../types';
import { AddFieldModal } from './AddFieldModal';
import './ModelFormCard.css';

/**
 * Given a field, return the list of columns that can be mapped to it.
 */
function getFieldOptions(
  field: ModelTypeDefinition['fields'][0] | { id: string; type: 'additional'; optional: boolean },
  csvFields: DataprepFieldType[],
  unusedFields: Set<string>,
) {
  return csvFields
    .filter((f) => unusedFields.has(f.id))
    .filter((f) => {
      // We don't have the type of additionnal fields, so we return all
      if (field.type === 'additional') return true;
      // it's a TUT field
      if (field.separator !== undefined) {
        return field.type === f.type && f.separator !== undefined;
      }
      return field.type === f.type;
    })
    .map((f) => ({ label: f.id === '' ? '<empty>' : f.id, value: f.id }));
}

interface ModelCardProps extends Pick<TableToTUTState, 'fields'> {
  entity: ModelTypeDefinition;
  mapping: Record<string, string>;
  missing: Set<string>;
  unused: Set<string>;
  onChange: (entity: ModelNameType, field: string, value: DataprepFieldType | null) => void;
}

export const ModelFormCard: FC<ModelCardProps> = ({
  entity,
  fields,
  mapping,
  unused,
  missing,
  onChange,
}) => {
  const { addToast } = useToasts();
  const [openAddField, setOpenAddField] = useState(false);
  const [additionalFields, setAdditionFields] = useState<Set<string>>(new Set());

  const fieldList = useMemo(() => {
    return [
      ...entity.fields,
      ...Array.from(additionalFields).map((name) => ({
        id: name,
        optional: true,
        type: 'additional' as const,
      })),
    ];
  }, [additionalFields, entity.fields]);

  const isFilled = fieldList.some((field) => mapping[field.id]);

  return (
    <div
      className={`card rounded entity ${missing.size > 0 ? 'error' : ''} ${isFilled ? 'filled' : ''}`}
    >
      <div className="card-body d-flex flex-column">
        <h5>
          {entity.label}
          {!entity.optional && <span className="text-danger">*</span>}
        </h5>
        <div className={'flex-grow-1'}>
          {fieldList.map((field) => (
            <div className="mb-2 field" key={`${entity.id}-${field.id}`}>
              <label
                htmlFor={`${entity.id}-${field.id}`}
                className={missing.has(field.id) ? 'text-danger' : ''}
              >
                {field.id}
                {!field.optional && <span className="text-danger">*</span>}
              </label>
              <div className="d-flex flex-grow-1 align-items-center">
                <Select
                  id={`${entity.id}-${field.id}`}
                  className="flex-grow-1"
                  isSearchable={field.type !== 'additional'}
                  isClearable={field.type !== 'additional'}
                  isDisabled={field.type === 'additional'}
                  value={
                    mapping[field.id]
                      ? { label: mapping[field.id], value: mapping[field.id] }
                      : null
                  }
                  onChange={(e) => {
                    const csvField = e ? fields.find((f) => f.id === e.value) : null;
                    onChange(entity.id, field.id, csvField || null);
                  }}
                  options={getFieldOptions(field, fields, unused)}
                />
                {field.type === 'additional' && (
                  <Button
                    tone="negative"
                    size="small"
                    className="ms-2"
                    onClick={() => {
                      setAdditionFields((prev) => {
                        const list = Array.from(prev).filter((f) => f !== field.id);
                        return new Set(list);
                      });
                      onChange(entity.id, field.id, null);
                    }}
                  >
                    <GoTrash />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-3">
          <button
            type="button"
            className="btn btn-sm btn-success"
            title={'Add an extra field'}
            disabled={unused.size === 0}
            onClick={() => setOpenAddField(true)}
          >
            <GoPlusCircle size="1.5em" className="me-1" />
            Add a field
          </button>
        </div>
      </div>

      {openAddField && (
        <AddFieldModal
          entity={entity.id}
          fields={fields.filter((f) => unused.has(f.id))}
          onSubmit={(fieldToAdd) => {
            if (!entity.fields.find((f) => f.id === fieldToAdd.id)) {
              setAdditionFields((prev) => {
                const list = [...Array.from(prev), fieldToAdd.id];
                return new Set(list);
              });
              onChange(entity.id, fieldToAdd.id, fieldToAdd);
            } else {
              addToast({
                title: 'Error',
                tone: 'negative',
                message: `Field ${name} already exists`,
              });
            }
            setOpenAddField(false);
          }}
          onCancel={() => setOpenAddField(false)}
        />
      )}
    </div>
  );
};
