import { Button } from '@keystone-ui/button';
import { Select } from '@keystone-ui/fields';
import { Tooltip } from '@ouestware/tooltip';
import { keyBy, omit } from 'lodash';
import { FC, useMemo, useState } from 'react';
import { MdHelp } from 'react-icons/md';

import {
  DEFAULT_FIELD_OPTIONS,
  DataprepFieldType,
  FIELD_TYPE_OPTIONS,
  FIELD_TYPE_OPTIONS_INDEX,
} from '../../types';

const FieldInput: FC<{
  field: DataprepFieldType;
  initialField: DataprepFieldType;
  onChange: (field: DataprepFieldType) => void;
}> = ({ field, initialField, onChange }) => {
  return (
    <div className="col-12 col-md-6 col-xl-4 p-2">
      <div className="card h-100">
        <div className="card-body small">
          <h5 className="card-title">
            {field.id === '' ? (
              <span className="fst-italic">empty</span>
            ) : (
              <strong>{field.id}</strong>
            )}
          </h5>

          <div className="row mb-2">
            <fieldset className="col-7">
              <label htmlFor={`field-${field.id}-type`} className="form-label">
                Field type{' '}
                <Tooltip attachment={['bottom', 'center']} targetAttachment={['top', 'center']}>
                  <MdHelp />
                  <div>
                    <ul className="list-unstyled text-start fst-italic">
                      <li>
                        <strong>Strings:</strong> filterable values by select and exact match. Used
                        for IDs.
                      </li>
                      <li>
                        <strong>Text content:</strong> text content searchable as text but not
                        filterable. Mainly used for text unit.
                      </li>
                      <li>
                        <strong>Hyperlinks:</strong> will be rendered as links, are searchable but
                        not filterable
                      </li>
                      <li>
                        <strong>Integers:</strong> filterable values by range filtering
                      </li>
                      <li>
                        <strong>Floats:</strong> filterable values by range filtering
                      </li>
                      <li>
                        <strong>Booleans:</strong> filterable values
                      </li>
                      <li>
                        <strong>Dates:</strong> filterable values by range filtering
                      </li>
                      <li>
                        <strong>Dates with time:</strong> filterable values by range filtering
                      </li>
                    </ul>
                  </div>
                </Tooltip>
              </label>
              <Select
                id={`field-${field.id}-type`}
                className="flex-grow-1"
                value={FIELD_TYPE_OPTIONS_INDEX[field.type]}
                options={FIELD_TYPE_OPTIONS}
                onChange={(option) => {
                  if (option)
                    onChange({
                      ...(option.value === initialField.type
                        ? initialField
                        : DEFAULT_FIELD_OPTIONS[option.value as DataprepFieldType['type']]),
                      id: field.id,
                    } as DataprepFieldType);
                }}
              />
            </fieldset>

            <fieldset className="col-5">
              <label htmlFor={`field-${field.id}-separator`} className="form-label">
                Separator{' '}
                <Tooltip attachment={['bottom', 'center']} targetAttachment={['top', 'center']}>
                  <MdHelp />
                  <div className="fst-italic">Only specify a value for multivalued fields</div>
                </Tooltip>
              </label>
              <input
                id={`field-${field.id}-separator`}
                type="text"
                className="form-control"
                value={field.separator || ''}
                onChange={(e) =>
                  onChange(
                    (e.target.value
                      ? { ...field, separator: e.target.value }
                      : omit(field, 'separator')) as DataprepFieldType,
                  )
                }
              />
            </fieldset>
          </div>

          <fieldset className="mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              id={`field-${field.id}-optional`}
              checked={!field.optional}
              onChange={(e) => onChange({ ...field, optional: !e.target.checked })}
            />
            <label className="form-check-label ms-2" htmlFor={`field-${field.id}-optional`}>
              Required
            </label>
          </fieldset>

          {field.type === 'date' && (
            <fieldset className="mb-2">
              <label htmlFor={`field-${field.id}-format`} className="form-label">
                Date format
              </label>
              <input
                id={`field-${field.id}-format`}
                type="text"
                className="form-control"
                value={field.format || ''}
                onChange={(e) => onChange({ ...field, format: e.target.value })}
              />
            </fieldset>
          )}
        </div>
      </div>
    </div>
  );
};

export const FieldTypesForm: FC<{
  fields: DataprepFieldType[];
  onSubmit: (fields: DataprepFieldType[]) => void;
  isLoading?: boolean;
}> = ({ fields: initialFields, onSubmit, isLoading }) => {
  const initialFieldsJSON = useMemo(() => JSON.stringify(initialFields), [initialFields]);
  const initialFieldsIndex = useMemo(() => keyBy(initialFields, 'id'), [initialFields]);
  const [fields, setFields] = useState(initialFields);
  const [query, setQuery] = useState('');

  const visibleFields = useMemo(() => {
    const cleanedQuery = query.trim().toLowerCase();
    return cleanedQuery
      ? fields.filter(({ id }) => id.toLowerCase().includes(cleanedQuery))
      : fields;
  }, [fields, query]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(fields);
      }}
    >
      <div className="row sticky-top bg-white py-3 border-bottom mb-2">
        <div className="col-3">
          <div className="input-group">
            <span className="input-group-text">Search</span>
            <input
              type="search"
              className="form-control"
              value={query}
              placeholder={`Filter ${initialFields.length} fields...`}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') e.preventDefault();
              }}
            />
          </div>
        </div>
        <div className="col-auto flex-grow-1 text-end">
          {isLoading && <div className="spinner-border spinner-border-sm me-2" role="status"></div>}
          <Button
            type="reset"
            className="me-2"
            isDisabled={initialFieldsJSON === JSON.stringify(fields)}
            onClick={() => setFields(initialFields)}
            tone="passive"
          >
            Reset
          </Button>
          <Button type="submit" tone="active">
            Next
          </Button>
        </div>
      </div>

      <div className="row">
        {visibleFields.map((field) => (
          <FieldInput
            key={field.id}
            field={field}
            initialField={initialFieldsIndex[field.id]}
            onChange={(newField) =>
              setFields(fields.map((f) => (f.id === newField.id ? newField : f)))
            }
          />
        ))}
        {!visibleFields.length && (
          <p className="text-muted my-5 text-center">
            {query ? `No field ID matches query "${query}"` : 'There are no field to configure.'}
          </p>
        )}
      </div>
    </form>
  );
};
