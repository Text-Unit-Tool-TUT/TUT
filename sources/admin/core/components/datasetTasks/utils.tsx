import { BaseFields } from '@keystone-6/core';
import { json, select } from '@keystone-6/core/fields';
import { BaseListTypeInfo } from '@keystone-6/core/types';
import { isArray, isObject } from 'lodash';

import { DataSetInDataTasks } from '../../../admin/pages/data-tasks';
import { hiddenFieldUI } from '../../utils/ui';
import { datasetTasks } from './collection';
import { DatasetTaskType, TaskStatusEnum } from './type';

/**
 * Default field for logs.
 * Log is a JSON with the following structure :Record<TaskId, { type:"success"|"error"|"progress", data:any}>
 */
const defaultTaskField = {
  taskLogs: json({
    access: {
      create: () => false,
      update: () => false,
    },
    ui: {
      ...hiddenFieldUI,
    },
    defaultValue: {},
  }),
};

/**
 * Produce the keystone schema fields for the given dataset task list.
 */
export function getDatasetTasksField(): BaseFields<BaseListTypeInfo> {
  return datasetTasks.reduce(
    (acc, curr) => ({
      ...acc,
      [curr.id]: select({
        access: {
          create: () => false,
          update: () => false,
        },
        ui: {
          ...hiddenFieldUI,
        },
        type: 'string',
        options: Object.entries(TaskStatusEnum).map(([label, value]) => ({ label, value })),
        defaultValue: TaskStatusEnum.Unknown,
      }),
    }),
    { ...defaultTaskField } as BaseFields<BaseListTypeInfo>,
  );
}

/**
 * Given the response of the check format API, return a formatted list of found extra fields.
 */
export function castTaskCheckFormatAPIResponseForFields(
  data: unknown,
): Array<{ table: string; column: string; type: string; multiple: boolean }> {
  if (isObject(data)) {
    if ('extraFields' in data && isObject(data.extraFields)) {
      const extraFields = data.extraFields as Record<string, unknown>;
      return Object.keys(extraFields).flatMap((table) => {
        if (isObject(extraFields[table])) {
          const tableFields = extraFields[table] as Record<
            string,
            { type: string; multiple?: boolean }
          >;
          return Object.keys(tableFields).map((column) => ({
            table,
            column,
            type: tableFields[column].type,
            multiple: tableFields[column].multiple || false,
          }));
        }
        return [];
      });
    }
  }
  return [];
}
export function castTaskCheckFormatAPIResponseForError(
  data: unknown,
): null | Array<{ table: string; fields: string; message: string }> {
  if (isObject(data)) {
    if ('headersErrors' in data && isArray(data.headersErrors) && data.headersErrors.length > 0) {
      return data.headersErrors.map((row) => ({
        table: row.model || '',
        fields: 'fields' in row ? row.fields.join(', ') : '',
        message: row.message || '',
      }));
    }
  }
  return null;
}

export function isJson(str: string): boolean {
  try {
    JSON.parse(str);
  } catch (e) {
    return false;
  }
  return true;
}

/**
 * Return the parsed task note/log for the given type.
 * If the data parameter is omitted, we take the data in the `dataset.taskLogs[task.id]`.
 */
export function getTaskNoteByStatus<T = any>(
  dataset: DataSetInDataTasks,
  task: DatasetTaskType,
  status: TaskStatusEnum,
  data?: T,
): JSX.Element | null {
  if (status === TaskStatusEnum.Unknown) return null;

  const taskLog = dataset.taskLogs[task.id];
  if (!taskLog) return null;
  if (isJson(taskLog)) {
    const entry = JSON.parse(taskLog) as { status: string; data: any };
    if (entry.status === status) {
      const dataValue = data || isJson(`${entry.data}`) ? JSON.parse(entry.data) : `${entry.data}`;
      if (status === TaskStatusEnum.Success) {
        return task.parseSuccessData ? (
          task.parseSuccessData(dataset, dataValue)
        ) : (
          <>{`${dataValue}`}</>
        );
      }
      if (status === TaskStatusEnum.Error) {
        return task.parseErrorData ? (
          task.parseErrorData(dataset, dataValue)
        ) : (
          <>{`${dataValue}`}</>
        );
      }
      if (status === TaskStatusEnum.InProgress) {
        return task.parseInProgressData ? (
          task.parseInProgressData(dataset, dataValue)
        ) : (
          <>{`${dataValue}`}</>
        );
      }
    }
  }

  return null;
}
