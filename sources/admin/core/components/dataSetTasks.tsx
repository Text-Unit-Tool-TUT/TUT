import { gql, useLazyQuery } from '@keystone-6/core/admin-ui/apollo';
import { Button } from '@keystone-ui/button';
import { Stack } from '@keystone-ui/core';
import axios from 'axios';
import { pick } from 'lodash';
import { FC, useEffect, useState } from 'react';

import { DataSetInDataTasks } from '../../admin/pages/data-tasks';
import {
  DataSetImportLogQuery,
  DataSetImportLogQueryVariables,
  DataSetStatusEnum,
  ImportReport,
} from '../types';

const WAITING_FOR_STATUS_LOCAL_STORAGE_KEY = 'dataTasks.waitingForStatus';

export const ImportOriginalData: FC<{ dataSet: DataSetInDataTasks }> = ({ dataSet }) => {
  const [report, setReport] = useState<ImportReport | null>(null);
  const [isLoading, setIsLoading] = useState<DataSetStatusEnum | null>(null);
  const [waitingForStatus, waitForStatus] = useState<DataSetStatusEnum | null>(
    localStorage.getItem(WAITING_FOR_STATUS_LOCAL_STORAGE_KEY) as DataSetStatusEnum | null,
  );

  const [dataSetLogQuery, { data, startPolling, stopPolling }] = useLazyQuery<
    DataSetImportLogQuery,
    DataSetImportLogQueryVariables
  >(
    gql`
      query DataSetImportLog($where: DataSetWhereUniqueInput!) {
        dataSet(where: $where) {
          status
          importLog
          extraFieldsSchema
        }
      }
    `,
    {
      variables: { where: { id: dataSet.id } },
      fetchPolicy: 'network-only',
    },
  );

  // mount
  useEffect(() => {
    dataSetLogQuery();
  }, []);

  useEffect(() => {
    //monitor status

    if (data && data.dataSet) {
      waitForStatus((prev) => {
        if (prev === data?.dataSet?.status) {
          // awaited status reached
          // stop monitoring
          stopPolling();
          // update waiting state
          return null;
        }
        return prev;
      });
    }
  }, [data, stopPolling, waitForStatus]);

  useEffect(() => {
    if (waitingForStatus)
      localStorage.setItem(
        WAITING_FOR_STATUS_LOCAL_STORAGE_KEY,
        DataSetStatusEnum[waitingForStatus],
      );
    else localStorage.removeItem(WAITING_FOR_STATUS_LOCAL_STORAGE_KEY);
  }, [waitingForStatus]);

  return (
    <Stack>
      {dataSet.originalData ? (
        <p>
          Uploaded Data file: <strong>{dataSet.originalData?.filename}</strong> (
          {(dataSet.originalData?.filesize / 1024).toFixed(2)}kb)
        </p>
      ) : (
        <p>You must upload original data first.</p>
      )}
      {/* TODO CONFIRM THIS DESTRUCTIVE ACTION */}
      <Button
        tone="negative"
        isLoading={
          waitingForStatus === DataSetStatusEnum.Empty &&
          data?.dataSet?.status !== DataSetStatusEnum.Empty
        }
        isDisabled={data?.dataSet?.status === DataSetStatusEnum.Empty}
        onClick={async () => {
          try {
            waitForStatus(DataSetStatusEnum.Empty);
            await axios.get<{ message: string }>(`/admin/api/rest/reset/${dataSet.id}`);
            startPolling(2000);
          } catch (error) {
            console.error(error);
            waitForStatus(null);
            stopPolling();
            //TODO use Notice
          }
        }}
      >
        Reset the dataSet
      </Button>

      <Stack>
        <h3 style={{ marginBottom: 0 }}>1. Check Original Data</h3>
        <Button
          isLoading={isLoading === DataSetStatusEnum.Empty}
          tone={data?.dataSet?.status === DataSetStatusEnum.Empty ? 'active' : 'passive'}
          onClick={async () => {
            try {
              setIsLoading(DataSetStatusEnum.DataChecked);
              const resp = await axios.get<ImportReport>(`/admin/api/rest/check/${dataSet.id}`);
              setReport(resp.data);
              await dataSetLogQuery();
            } catch (error) {
              console.error(error);
              //TODO use Notice
            } finally {
              setIsLoading(null);
            }
          }}
        >
          Check format
        </Button>
        <div>
          Custom data fields:
          <textarea
            style={{
              border: '1px solid black',
              width: '100%',
              height: '50vh',
            }}
            disabled
            value={JSON.stringify(report || data?.dataSet?.extraFieldsSchema, null, 2)}
          />
        </div>
      </Stack>

      <h3>2. Import original data</h3>
      <Button
        isLoading={isLoading === DataSetStatusEnum.DataImported}
        tone={data?.dataSet?.status === DataSetStatusEnum.DataChecked ? 'active' : 'passive'}
        isDisabled={!data?.dataSet?.status || data?.dataSet?.status < DataSetStatusEnum.DataChecked}
        onClick={async () => {
          try {
            waitForStatus(DataSetStatusEnum.DataImported);

            await axios.get<{ message: string }>(`/admin/api/rest/import/${dataSet.id}`);
            startPolling(2000);
          } catch (error) {
            stopPolling();
            console.error(error);
            waitForStatus(null);
            //TODO use Notice
          }
        }}
      >
        Import Data
      </Button>
      <textarea
        style={{
          border: '1px solid black',
          width: '100%',
          height: '50vh',
        }}
        disabled
        value={
          data?.dataSet?.importLog
            ? JSON.stringify(pick(data.dataSet?.importLog, ['dataInsert', 'dataErrors']), null, 2)
            : ''
        }
      />
      <h3>3. Calculate Embeddings </h3>
      <Button
        isLoading={waitingForStatus === DataSetStatusEnum.EmbeddingsDone}
        tone={data?.dataSet?.status === DataSetStatusEnum.DataImported ? 'active' : 'passive'}
        isDisabled={
          data?.dataSet?.status ? data.dataSet.status < DataSetStatusEnum.DataImported : undefined
        }
        onClick={async () => {
          try {
            waitForStatus(DataSetStatusEnum.EmbeddingsDone);

            await axios.get<{ message: string }>(
              `/admin/api/rest/embeddings-generate/${dataSet.id}`,
            );
            startPolling(2000);
          } catch (error) {
            stopPolling();
            console.error(error);
            waitForStatus(null);
            //TODO use Notice
          }
        }}
      >
        Start embeddings
      </Button>
      <h3>4. Dimensions reductions + clustering </h3>
      <Button
        isLoading={waitingForStatus === DataSetStatusEnum.ClusterDone}
        tone={data?.dataSet?.status === DataSetStatusEnum.EmbeddingsDone ? 'active' : 'passive'}
        isDisabled={
          data?.dataSet?.status ? data.dataSet.status < DataSetStatusEnum.EmbeddingsDone : undefined
        }
        onClick={async () => {
          try {
            waitForStatus(DataSetStatusEnum.ClusterDone);

            await axios.get<{ message: string }>(`/admin/api/rest/embeddings-reduce/${dataSet.id}`);
            startPolling(2000);
          } catch (error) {
            stopPolling();
            console.error(error);
            waitForStatus(null);
            //TODO use Notice
          }
        }}
      >
        Start Umap + HDBScan
      </Button>
      {data?.dataSet?.status && data?.dataSet?.status >= DataSetStatusEnum.ClusterDone && (
        <iframe
          width="100%"
          height="500px"
          src={`/admin/data/media/${dataSet.slug}_umap_plot.html`}
        />
      )}
      <h4>5. Publish data (index in ES)</h4>
      <Button
        isLoading={isLoading === DataSetStatusEnum.IndexUpdated}
        tone={
          data?.dataSet?.status && data?.dataSet?.status >= DataSetStatusEnum.DataImported
            ? 'active'
            : 'passive'
        }
        //isDisabled={data?.dataSet?.status === 'indexed'}
        onClick={async () => {
          try {
            setIsLoading(DataSetStatusEnum.IndexUpdated);

            await axios.get<{ message: string }>(`/admin/api/rest/index-dataset/${dataSet.id}`);
          } catch (error) {
            console.error(error);
          } finally {
            setIsLoading(null);
          }
        }}
      >
        Update dataSet exploration tool
      </Button>
    </Stack>
  );
};
