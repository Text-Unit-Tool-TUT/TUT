import { Button } from '@keystone-ui/button';
import { AlertDialog } from '@keystone-ui/modals';
import { Notice } from '@keystone-ui/notice';
import { Pill } from '@keystone-ui/pill';
import { useToasts } from '@keystone-ui/toast';
import { isFunction } from 'lodash';
import { FC, useCallback, useMemo, useState } from 'react';

import { DataSet } from '../DatasetSelector';
import { DatasetTaskType, TaskStatusEnum } from './type';
import { getTaskNoteByStatus } from './utils';

/**
 * Simple component that display a badge for the status of a task
 */
const TaskStatus: FC<{ status?: string }> = ({ status }) => {
  const { label, tone }: { label: string; tone: string } = useMemo(() => {
    if (status) {
      if (status === TaskStatusEnum.Error) return { label: 'Error', tone: 'negative' };
      if (status === TaskStatusEnum.InProgress) return { label: 'Running', tone: 'help' };
      if (status === TaskStatusEnum.Success) return { label: 'Ok', tone: 'positive' };
      if (status === TaskStatusEnum.OutDated) return { label: 'Outdated', tone: 'warning' };
    }
    return { label: 'unknown', tone: 'passive' };
  }, [status]);

  return <Pill tone={tone as any}>{label}</Pill>;
};

/**
 * Main component
 */
export const DatasetTask: FC<{ dataset: DataSet; task: DatasetTaskType }> = ({ dataset, task }) => {
  const { addToast } = useToasts();
  const [loading, setLoading] = useState(false);
  const [isConfirmationOpened, setConfirmationOpened] = useState(false);
  const isDisabled = useMemo(() => task.isDisabled(dataset), [task.isDisabled, dataset]);

  /**
   * Reset the component state
   */
  const resetState = useCallback(() => {
    setConfirmationOpened(false);
    setLoading(true);
  }, []);

  /**
   * Execute the task action.
   */
  const taskExec = useCallback(async () => {
    try {
      resetState();
      await task.action(dataset);
      addToast({
        title: task.opts?.toast?.title || 'Success',
        tone: task.opts?.toast?.tone || 'positive',
        message: task.opts?.toast?.text || `${task.label} succeed !`,
      });
    } catch (error) {
      addToast({ title: 'Error', tone: 'negative', message: (error as Error).message });
    } finally {
      setLoading(false);
    }
  }, [task, dataset, addToast, resetState]);

  const description = useMemo(() => {
    return isFunction(task.description) ? task.description(dataset) : task.description;
  }, [task, dataset]);

  const status = useMemo(() => dataset[task.id as 'taskReset'], [dataset, task.id]);
  const errorNote = useMemo(
    () => getTaskNoteByStatus(dataset, task, TaskStatusEnum.Error),
    [dataset, task],
  );
  const successNote = useMemo(
    () => getTaskNoteByStatus(dataset, task, TaskStatusEnum.Success),
    [dataset, task],
  );
  const inprogressNote = useMemo(
    () => getTaskNoteByStatus(dataset, task, TaskStatusEnum.InProgress),
    [dataset, task],
  );

  /**
   * Action when you click on the button
   * - exec the task
   * - display a confirmation modale
   */
  const onButtonClick = useCallback(() => {
    if (task.isDangerous || status === TaskStatusEnum.InProgress) {
      setConfirmationOpened(true);
    } else {
      taskExec();
    }
  }, [taskExec, task, status]);

  return (
    <div className={`task ${isDisabled ? 'disabled' : ''} ${task.isDangerous ? 'danger' : ''}`}>
      <div className="task-header">
        <h3>{task.label}</h3>
        <TaskStatus status={status ?? undefined} />
      </div>
      <div className="task-body">
        {description}

        {/* If action has an error, it is displayed on top */}
        {status === TaskStatusEnum.Error && (
          <Notice title="Error" tone="negative">
            <div className="notice">{errorNote}</div>
          </Notice>
        )}

        {/* If action is running */}
        {status === TaskStatusEnum.InProgress && (
          <Notice title={'Running...'} tone={'help'}>
            <div className="notice">{inprogressNote}</div>
          </Notice>
        )}

        {/* If action is OK */}
        {status === TaskStatusEnum.Success && !task.opts?.hideSuccessNotice && (
          <Notice title={'Success'} tone={'positive'}>
            <div className="notice">{successNote}</div>
          </Notice>
        )}
      </div>
      <div className="task-footer">
        <Button
          isLoading={loading || status === TaskStatusEnum.InProgress}
          isDisabled={isDisabled}
          tone={task.isDangerous ? 'negative' : 'passive'}
          onClick={onButtonClick}
          style={{ flexGrow: 1 }}
        >
          {task.label}
        </Button>
      </div>

      {/* Confirmation modal for dangerous action */}
      <AlertDialog
        isOpen={isConfirmationOpened}
        title="Confirmation"
        actions={{
          cancel: {
            action: () => setConfirmationOpened(false),
            label: 'No',
          },
          confirm: {
            action: () => taskExec(),
            label: 'Yes',
          },
        }}
      >
        {status === TaskStatusEnum.InProgress ? (
          <p>This task is already running. Are you sure you want to continue ?</p>
        ) : (
          <p>
            This action is dangerous and may cause data loss. Are you sure you want to continue ?
          </p>
        )}
      </AlertDialog>
    </div>
  );
};
