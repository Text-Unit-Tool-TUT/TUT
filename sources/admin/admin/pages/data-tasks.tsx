import { PageContainer } from '@keystone-6/core/admin-ui/components';
import { Heading, Stack } from '@keystone-ui/core';
import { useState } from 'react';

import { DataSet, DatasetSelector } from '../../core/components/DatasetSelector';
import { ImportOriginalData } from '../../core/components/datasetTasks/';

export default function DataTasks() {
  const [selectedDataSet, selectDataSet] = useState<DataSet | null>(null);

  return (
    <PageContainer header={<Heading type="h3">Data tasks</Heading>}>
      <Stack gap="medium">
        <DatasetSelector selected={selectedDataSet} onChange={selectDataSet} />
        {selectedDataSet && <ImportOriginalData dataSet={selectedDataSet} />}
      </Stack>
    </PageContainer>
  );
}
