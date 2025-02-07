import { BaseFields } from '@keystone-6/core';
import { float, integer, json, text, timestamp } from '@keystone-6/core/fields';
import { BaseListTypeInfo } from '@keystone-6/core/types';
import { isInteger, isNaN, isNil, isNumber, mapValues } from 'lodash';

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
      case 'integer':
        return integer({ db: { isNullable: true } });
      case 'float':
        return float({ db: { isNullable: true } });
      case 'date':
        return isoDate({ db: { isNullable: true } });
      case 'datetime':
        return timestamp({ db: { isNullable: true } });
      case 'json':
        return json();
      default:
        //default to text
        return text({ db: { isNullable: true } });
    }
  });
  return extraModel;
};

export function castFieldValue(value: unknown, spec: FieldType): ProcessedDataTypes {
  //TODO: put separator configuration somewhere. In dataset?
  let values: string[] | number[] = [];
  if (spec.multiple) {
    values = !isNil(value) && `${value}` !== '' ? `${value}`.split('|') : [];
  } else {
    values = !isNil(value) && `${value}` !== '' ? [`${value}`] : [];
  }

  switch (spec.type) {
    case 'text':
      //nothing to do
      break;
    case 'float':
      values = values.map((v) => {
        const n = +v;
        if (!isNumber(n) || isNaN(n)) throw new Error(`value ${value} is not a valid float number`);
        return n;
      });
      break;
    case 'integer':
      values = values.map((v) => {
        const n = +v;
        if (!isNumber(n) || isNaN(n) || !isInteger(n))
          throw new Error(`value ${value} is not a valid number`);
        return n;
      });
      break;
    case 'datetime':
    case 'date':
      values = values.map((value) => {
        try {
          const date = new Date(value);
          return date.toISOString();
        } catch (error) {
          throw new Error(`value ${value} is not a valid date`);
        }
      });
  }
  const result = spec.multiple ? values : values[0];
  return isNil(result) ? null : result;
}

export function castFieldKey(
  key: string,
  forbiddenNames?: string[],
): { fieldName: string; fieldType: FieldType } {
  // parse extraField type
  const r = key.match(/^(.*?):(.*?)(\[\])?$/);
  if (r) {
    const [, fieldname, fieldType, fieldIsMultiple] = r;
    if (forbiddenNames && forbiddenNames.includes(slugify(fieldname)))
      throw new Error(`Extra field can't be named ${fieldname}, it is a reserved name`);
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

  if (forbiddenNames && forbiddenNames.includes(slugify(key)))
    throw new Error(`Extra field can't be named ${key}, it is a reserved name`);
  return {
    fieldName: slugify(key),
    fieldType: {
      type: 'text',
    },
  };
}
