import { BaseFields } from "@keystone-6/core";
import { calendarDay, integer, text } from "@keystone-6/core/fields";
import { BaseListTypeInfo } from "@keystone-6/core/types";
import { mapValues } from "lodash";

export const dataSetFields = (specifications: Record<string, FieldType>): BaseFields<BaseListTypeInfo> => {

  const extraModel = mapValues(specifications, fieldType => {

    //TODO: handle multiple which implies either ManyToMany or JSON
    switch (fieldType.type) {
      case "text":
        return text();
      case "number":
        return integer();
      case 'date':
        return calendarDay();
      default:
        //default to text
        return text()
    }
  })
  return extraModel
}