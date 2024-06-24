import { gql, useLazyQuery } from '@keystone-6/core/admin-ui/apollo';
import { Stack } from '@keystone-ui/core';
import { useToasts } from '@keystone-ui/toast';
import { FC, useCallback, useEffect, useState } from 'react';

import { DataSetInDataTasks } from '../../../admin/pages/data-tasks';
import { DataSetImportLogQuery, DataSetImportLogQueryVariables } from '../../types';
import { Loader } from '../Loader';
import { datasetTasks } from './collection';
import './style.css';
import { DatasetTask } from './task';

export const ImportOriginalData: FC<{ dataSet: DataSetInDataTasks }> = ({ dataSet }) => {
  const [isKeystoneReady, setKeystoneReady] = useState(true);
  const { addToast } = useToasts();

  const onNewUIVersion = useCallback(() => {
    addToast({
      title: 'Keystone is back',
      tone: 'warning',
      message: 'You should reload the page',
    });
  }, [addToast]);

  const [dataSetLogQuery, { data, startPolling, stopPolling, networkStatus }] = useLazyQuery<
    DataSetImportLogQuery,
    DataSetImportLogQueryVariables
  >(
    gql`
      query DataSetImportLog($where: DataSetWhereUniqueInput!) {
        dataSet(where: $where) {
          extraFieldsSchema
          taskReset
          taskCheckFormat
          taskDataImport
          taskEmbeddings
          taskReductionClustering
          taskIndexation
          taskLogs
          taskExport
        }
      }
    `,
    {
      variables: { where: { id: dataSet.id } },
      fetchPolicy: 'network-only',
      notifyOnNetworkStatusChange: true,
    },
  );

  useEffect(() => {
    setKeystoneReady((prev) => {
      if (networkStatus === 6 || networkStatus === 1) return prev;
      return networkStatus !== 8;
    });
  }, [networkStatus]);

  // mount
  useEffect(() => {
    dataSetLogQuery();
    startPolling(1000);
    return () => stopPolling();
  }, []);

  return (
    <Stack>
      {dataSet.originalData ? (
        <p>
          Uploaded Data file:{' '}
          <a href={dataSet.originalData.url} download={dataSet.originalData.filename}>
            {dataSet.originalData?.filename}
          </a>{' '}
          ({(dataSet.originalData?.filesize / 1024).toFixed(2)}kb)
        </p>
      ) : (
        <p>You must upload original data first.</p>
      )}

      <div className="dataset-tasks">
        {datasetTasks.map((task) => (
          <DatasetTask key={task.id} task={task} dataset={{ ...dataSet, ...data?.dataSet }} />
        ))}
      </div>

      {!isKeystoneReady && (
        <Loader onUnMount={onNewUIVersion} message={'Please wait, keystone is restarting...'} />
      )}
    </Stack>
  );
};
