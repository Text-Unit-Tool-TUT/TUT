import { BaseFields } from '@keystone-6/core';
import { calendarDay, integer, text } from '@keystone-6/core/fields';
import { BaseListTypeInfo } from '@keystone-6/core/types';
import { mapValues } from 'lodash';
import { FieldType } from '../types';

export const dataSetFields = (
  specifications?: Record<string, FieldType>
): BaseFields<BaseListTypeInfo> => {
  if (!specifications) return {};
  const extraModel = mapValues(specifications, (fieldType) => {
    //TODO: handle multiple which implies either ManyToMany or JSON
    switch (fieldType.type) {
      case 'text':
        return text({ db: { isNullable: true } });
      case 'number':
        return integer();
      case 'date':
        return calendarDay();
      default:
        //default to text
        return text({ db: { isNullable: true } });
    }
  });
  return extraModel;
};
