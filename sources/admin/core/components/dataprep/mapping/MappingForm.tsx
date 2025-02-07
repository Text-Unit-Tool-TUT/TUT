import { Button } from '@keystone-ui/button';
import { useToasts } from '@keystone-ui/toast';
import { isEqual } from 'lodash';
import { FC, useEffect, useState } from 'react';

import { TableToTUTState } from '../../../../admin/pages/table-to-tut';
import { ModelNameType, TUT_MODELS } from '../../../types';
import { ModelFormCard } from './ModelFormCard';

function hasMissingValues(mapping: TableToTUTState['mapping']) {
  const missing: Partial<Record<ModelNameType, Set<string>>> = {};
  TUT_MODELS.forEach((entity) => {
    const isRequired = !entity.optional;
    const isFilled = Object.keys(mapping[entity.id]).length > 0;
    // if entity is required or filled, check if all required fields are mapped
    if (isRequired || isFilled) {
      entity.fields.forEach((field) => {
        if (field.optional) return;
        if (!mapping[entity.id][field.id]) {
          if (!missing[entity.id]) missing[entity.id] = new Set();
          missing[entity.id]?.add(field.id);
        }
      });
    }
  });
  return missing;
}

interface MappingFormProps extends Pick<TableToTUTState, 'fields' | 'mapping'> {
  onSubmit: (mapping: TableToTUTState['mapping']) => void;
}
export const MappingForm: FC<MappingFormProps> = ({ fields, mapping, onSubmit }) => {
  const { addToast } = useToasts();
  const [draftMapping, setDraftMapping] = useState(mapping);
  const [missing, setMissing] = useState(hasMissingValues(mapping));
  const [unusedFields, setUnusedFields] = useState(new Set<string>());

  useEffect(() => {
    setMissing(hasMissingValues(draftMapping));
  }, [draftMapping]);

  useEffect(() => {
    const usedField = new Set<string>();
    Object.values(draftMapping).forEach((entityMapping) => {
      Object.values(entityMapping).forEach((field) => {
        usedField.add(field);
      });
    });
    const availableFields = new Set(
      fields.map((field) => (field.id === '' ? '<empty>' : field.id)),
    );
    setUnusedFields(new Set(Array.from(availableFields).filter((f) => !usedField.has(f))));
  }, [draftMapping, fields]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (Object.keys(missing).length > 0) {
          addToast({
            title: 'Validation failed',
            tone: 'negative',
            message: 'There are some missing fields',
          });
        } else onSubmit(draftMapping);
      }}
    >
      <div className="row sticky-top bg-white py-3 border-bottom mb-2">
        <div className="col-8 flex-grow-1">
          {unusedFields.size > 0 && (
            <span>
              <strong>Unmapped columns:</strong>&nbsp;
              {Array.from(unusedFields).join(', ')}
            </span>
          )}
          {unusedFields.size === 0 && (
            <span>
              <strong>All columns are mapped</strong>
            </span>
          )}
        </div>
        <div className="col-auto flex-grow-1 text-end">
          <Button
            type="reset"
            className="me-2"
            isDisabled={isEqual(draftMapping, mapping)}
            onClick={() => setDraftMapping(mapping)}
            tone="passive"
          >
            Reset
          </Button>
          <Button type="submit" tone="active">
            Next
          </Button>
        </div>
      </div>

      <div className="card-group gap-3">
        {TUT_MODELS.filter((t) => t.id !== 'Media').map((entity) => (
          <ModelFormCard
            key={entity.id}
            entity={entity}
            mapping={draftMapping[entity.id]}
            missing={missing[entity.id] || new Set()}
            unused={unusedFields}
            fields={fields}
            onChange={(entity, targetField, csvField) => {
              // making a deep copy to avoid mutating the state
              const newMapping = { ...draftMapping };
              newMapping[entity] = {
                ...newMapping[entity],
              };
              if (csvField) newMapping[entity][targetField] = csvField.id;
              else delete newMapping[entity][targetField];
              setDraftMapping(newMapping);
            }}
          />
        ))}
      </div>
    </form>
  );
};
