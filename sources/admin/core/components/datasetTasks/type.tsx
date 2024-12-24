import { DataSet } from '../DatasetSelector';

/**
 * Definition of an action
 */
export type DatasetTaskType<ID = any, T = unknown> = {
  // ID of the task (must only contain [_a-zA-Z0-9])
  id: ID;
  // Name of the action
  label: string;
  // A description of what the action does
  description?: JSX.Element | ((dataset: DataSet) => JSX.Element);
  // Is a dangerous task ? (if true, we ask for a confirmation)
  isDangerous?: boolean;
  // If the task is disabled or not
  isDisabled: (dataset: DataSet) => boolean;
  // The execution of the action
  action: (dataset: DataSet) => Promise<T> | T;
  // What to display in case of success data
  parseSuccessData?: (dataset: DataSet, data: unknown) => JSX.Element;
  // What to display in case of in progress data
  parseInProgressData?: (dataset: DataSet, data: unknown) => JSX.Element;
  // What to display in case of in progress data
  parseErrorData?: (dataset: DataSet, data: unknown) => JSX.Element;
  // Some options for success part, when displaying notice & toast
  opts?: {
    toast?: { title?: string; text?: string; tone?: 'positive' | 'negative' | 'warning' | 'help' };
    hideSuccessNotice?: boolean;
  };
};

export enum TaskStatusEnum {
  Unknown = 'unknown',
  InProgress = 'running',
  Success = 'success',
  Error = 'error',
  OutDated = 'outdated',
}
