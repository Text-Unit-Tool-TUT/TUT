import axios from 'axios';
import { FC, useEffect, useState } from 'react';

import { Button } from '@keystone-ui/button';
import { Stack } from '@keystone-ui/core';

import { gql, useLazyQuery } from '@keystone-6/core/admin-ui/apollo';
import { DataSetInDataTasks } from '../../admin/pages/data-tasks';
import { DataSetImportLogQuery, DataSetImportLogQueryVariables, ImportReport } from '../types';

export const ImportOriginalData: FC<{ dataSet: DataSetInDataTasks }> = ({ dataSet }) => {
  const [report, setReport] = useState<ImportReport | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [loadingReport, setLoadingReport] = useState<NodeJS.Timeout | null>(null);

  const [importLogQuery, { data, loading: loadingImportLog }] = useLazyQuery<
    DataSetImportLogQuery,
    DataSetImportLogQueryVariables
  >(
    gql`
      query DataSetImportLog($where: DataSetWhereUniqueInput!) {
        dataSet(where: $where) {
          importLog
        }
      }
    `,
    { variables: { where: { id: dataSet.id } } }
  );

  useEffect(() => {
    importLogQuery();
    return () => {
      if (loadingReport) clearInterval(loadingReport);
    };
  }, []);

  return (
    <Stack>
      <h3 style={{ marginBottom: 0 }}>Import Original Data</h3>
      {dataSet.originalData ? (
        <p>
          {dataSet.originalData?.filename} ({dataSet.originalData?.filesize}b)
        </p>
      ) : (
        <p>You must upload original data first.</p>
      )}
      <Button
        isLoading={isLoading}
        isDisabled={dataSet.originalData === null}
        onClick={async () => {
          try {
            setIsLoading(true);
            setLoadingReport(setInterval(importLogQuery, 2000));
            const resp = await axios.get<ImportReport>(`/admin/api/rest/import/${dataSet.id}`);
            setReport(resp.data);
            importLogQuery();
          } catch (error) {
            console.error(error);
            //TODO use Notice
          } finally {
            setIsLoading(false);
          }
        }}
      >
        Import
      </Button>
      {report && (
        <textarea
          style={{
            border: '1px solid black',
            width: '100%',
            height: '50vh',
          }}
          disabled
          value={JSON.stringify(report, null, 2)}
        />
      )}
      {data && (
        <textarea
          style={{
            border: '1px solid black',
            width: '100%',
            height: '50vh',
          }}
          disabled
          value={JSON.stringify(data.dataSet?.importLog, null, 2)}
        />
      )}
    </Stack>
  );
};
