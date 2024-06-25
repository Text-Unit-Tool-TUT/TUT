import { gql, useQuery } from '@keystone-6/core/admin-ui/apollo';
import { GraphQLErrorNotice, PageContainer } from '@keystone-6/core/admin-ui/components';
import { Box, Heading, Stack } from '@keystone-ui/core';
import { Select } from '@keystone-ui/fields';
import { useEffect, useState } from 'react';

import { ImportOriginalData } from '../../core/components/datasetTasks/';
import { DataSetsInDataTasksQuery } from '../../core/types/gql/graphql';

const localStorageSelectedDataSetKey = 'admin.importTaskPage.selectedDataSet';

export type DataSetInDataTasks = NonNullable<DataSetsInDataTasksQuery['dataSets']>[number];

const datasetToOption = (dataset: DataSetInDataTasks) => ({
  label: dataset.name || dataset.slug || 'N/A',
  value: dataset.id,
});

export default function DataTasks() {
  const [selectedDataSet, selectDataSet] = useState<DataSetInDataTasks | null>(null);
  const { data, loading, error } = useQuery<DataSetsInDataTasksQuery>(
    gql(`query DataSetsInDataTasks {
    dataSets  {
      id
      name
      slug
      taskReset
      taskCheckFormat
      taskDataImport
      taskEmbeddings
      taskReductionClustering
      taskIndexation
      taskLogs
      taskExport
      originalData {
        filename
        filesize
        url
      }
    }
  }`),
    { fetchPolicy: 'no-cache' },
  );
  useEffect(() => {
    if (selectedDataSet) localStorage.setItem(localStorageSelectedDataSetKey, selectedDataSet?.id);
  }, [selectedDataSet]);

  useEffect(() => {
    //load local storage
    if (data && data.dataSets) {
      const selectedId = localStorage.getItem(localStorageSelectedDataSetKey);
      const _selectedDataset = data.dataSets.find((d) => d.id === selectedId);
      if (_selectedDataset) selectDataSet(_selectedDataset);
    }
  }, [data]);

  return (
    <PageContainer header={<Heading type="h3">Data tasks</Heading>}>
      {loading === false && data?.dataSets && (
        <Stack gap="medium">
          <Box width="max(50%, 250px)">
            <h2 style={{ marginBottom: 0, width: 'auto' }}>
              <label htmlFor="dataset-select">Data Set</label>
            </h2>
            <Select
              id="dataset-select"
              value={selectedDataSet ? datasetToOption(selectedDataSet) : null}
              onChange={(selectedOption) => {
                const d =
                  selectedOption && data.dataSets?.find((d) => d.id === selectedOption.value);
                selectDataSet(d || null);
              }}
              options={data.dataSets.map((d) => datasetToOption(d))}
            />
          </Box>
          {selectedDataSet && <ImportOriginalData dataSet={selectedDataSet} />}
        </Stack>
      )}

      {error && (
        <GraphQLErrorNotice errors={error.graphQLErrors} networkError={error.networkError} />
      )}
    </PageContainer>
  );
}
