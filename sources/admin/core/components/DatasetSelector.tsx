import { gql, useQuery } from '@keystone-6/core/admin-ui/apollo';
import { GraphQLErrorNotice } from '@keystone-6/core/admin-ui/components';
import { Box } from '@keystone-ui/core';
import { Select } from '@keystone-ui/fields';
import { FC, useEffect } from 'react';

import { DataSetsInDataTasksQuery } from '../../core/types/gql/graphql';
import { Loader } from './Loader';

const localStorageSelectedDataSetKey = 'admin.selectedDataSet';

export type DataSet = NonNullable<DataSetsInDataTasksQuery['dataSets']>[number];

const datasetToOption = (dataset: DataSet) => ({
  label: dataset.name || dataset.slug || 'N/A',
  value: dataset.id,
});

interface DatasetSelectorProps {
  selected: DataSet | null;
  onChange: (dataset: DataSet | null) => void;
}
export const DatasetSelector: FC<DatasetSelectorProps> = ({ selected, onChange }) => {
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
    if (selected) localStorage.setItem(localStorageSelectedDataSetKey, selected?.id);
  }, [selected]);

  useEffect(() => {
    //load local storage
    if (data && data.dataSets) {
      const selectedId = localStorage.getItem(localStorageSelectedDataSetKey);
      const _selectedDataset = data.dataSets.find((d) => d.id === selectedId);
      if (_selectedDataset) onChange(_selectedDataset);
    }
  }, [data]);

  return (
    <Box width="max(50%, 250px)">
      <h2 style={{ marginBottom: 0, width: 'auto' }}>
        <label htmlFor="dataset-select">Data Set</label>
      </h2>
      <Select
        id="dataset-select"
        value={selected ? datasetToOption(selected) : null}
        onChange={(selectedOption) => {
          const d = selectedOption && data?.dataSets?.find((d) => d.id === selectedOption.value);
          onChange(d || null);
        }}
        options={data?.dataSets?.map((d) => datasetToOption(d))}
      />
      {loading && <Loader message={'Loading datasets...'} />}
      {error && (
        <GraphQLErrorNotice errors={error.graphQLErrors} networkError={error.networkError} />
      )}
    </Box>
  );
};
