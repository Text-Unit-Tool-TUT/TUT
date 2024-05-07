import { BaseFields } from '@keystone-6/core';
import { integer, json, text } from '@keystone-6/core/fields';
import { BaseListTypeInfo } from '@keystone-6/core/types';
import { isNaN, mapValues } from 'lodash';

import { isoDate } from '../../components/IsoDateField';
import { EXTRA_FIELD_TYPES_STR, ExtraFieldTypes, FieldType, ProcessedDataTypes } from '../../types';
import { slugify } from '../../utils/slugs';

export const keystoneFields = (
  specifications?: Record<string, FieldType>,
): BaseFields<BaseListTypeInfo> => {
  if (!specifications) return {};
  const extraModel = mapValues(specifications, (fieldType) => {
    if (fieldType.multiple) return json();
    switch (fieldType.type) {
      case 'text':
        return text({ db: { isNullable: true } });
      case 'number':
        return integer();
      case 'date':
        return isoDate();
      default:
        //default to text
        return text({ db: { isNullable: true } });
    }
  });
  return extraModel;
};

export function castFieldValue(_value: string | number, spec: FieldType): ProcessedDataTypes {
  // cast to string
  const value = typeof _value === 'number' ? '' + _value : _value;
  //TODO: put separator configuration somewhere. In dataset?
  let values: string[] | number[] = spec.multiple ? value.split('|') : [value];
  switch (spec.type) {
    case 'text':
      //nothing to do
      break;
    case 'number':
      values = values.map((v) => {
        const n = +v;
        if (isNaN(n))
          //TODO: use custom error
          throw new Error(`value ${value} is not a valid number`);
        return n;
      });
      break;
    case 'date':
      values = values.map((value) => {
        try {
          //TODO: should we return a real date or a string representation is better?
          const date = new Date(value);
          return date.toISOString();
        } catch (error) {
          console.log(error);
          throw new Error(`value ${value} is not a valid date`);
        }
      });
  }
  return spec.multiple ? values : values[0];
}

export const castFieldKey = (key: string) => {
  // parse extraField type
  const r = key.match(/^(.*?):(.*?)(\[\])?$/);
  if (r) {
    const [, fieldname, fieldType, fieldIsMultiple] = r;
    if (EXTRA_FIELD_TYPES_STR.includes(fieldType)) {
      return {
        fieldName: slugify(fieldname),
        fieldType: {
          type: fieldType as ExtraFieldTypes,
          multiple: fieldIsMultiple === '[]' || undefined,
        },
      };
    }
  }
  throw new Error(
    `Column name "${key}" does not respect mandatory syntax 'field:type' or 'field:type[]' type must be one of ${EXTRA_FIELD_TYPES_STR}`,
  );
};
