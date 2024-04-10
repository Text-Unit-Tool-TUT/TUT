import { gql, useQuery } from "@keystone-6/core/admin-ui/apollo";
import {
  GraphQLErrorNotice,
  PageContainer,
} from "@keystone-6/core/admin-ui/components";
import { useKeystone } from "@keystone-6/core/admin-ui/context";
import { Button } from "@keystone-ui/button";
import { Box, Heading, Stack } from "@keystone-ui/core";
import { Select } from "@keystone-ui/fields";
import { useState } from "react";

import { DataSetsInDataTasksQuery } from "../../gql/graphql";

type DataSetInDataTasks = NonNullable<
  DataSetsInDataTasksQuery["dataSets"]
>[number];
const datasetToOption = (dataset: DataSetInDataTasks) => ({
  label: dataset.name || dataset.slug || "N/A",
  value: dataset.id,
});

export default function DataTasks() {
  const keystone = useKeystone();
  console.log(keystone);

  const [selectedDataSet, selectDataSet] = useState<DataSetInDataTasks | null>(
    null
  );
  const { data, loading, error } = useQuery<DataSetsInDataTasksQuery>(
    gql(`query DataSetsInDataTasks {
    dataSets  {
      id
      name
      slug
      originalData {
        filename
        filesize
      }
    }
  }`)
  );
  console.log(selectedDataSet);

  return (
    <PageContainer header={<Heading type="h3">Data tasks</Heading>}>
      {loading === false && data?.dataSets && (
        <Stack gap="medium">
          <Box width="max(50%, 250px)">
            <h2 style={{ marginBottom: 0, width: "auto" }}>
              <label htmlFor="dataset-select">Data Set</label>
            </h2>
            <Select
              id="dataset-select"
              value={selectedDataSet ? datasetToOption(selectedDataSet) : null}
              onChange={(selectedOption) => {
                console.log(selectedOption);
                const d =
                  selectedOption &&
                  data.dataSets?.find((d) => d.id === selectedOption.value);
                selectDataSet(d || null);
              }}
              options={data.dataSets.map((d) => datasetToOption(d))}
            />
          </Box>
          {selectedDataSet && (
            <Stack>
              <h3 style={{ marginBottom: 0 }}>Import Original Data</h3>
              {selectedDataSet.originalData ? (
                <p>
                  {selectedDataSet.originalData?.filename} (
                  {selectedDataSet.originalData?.filesize}b)
                </p>
              ) : (
                <p>You must upload original data first.</p>
              )}
              <Button isDisabled={selectedDataSet.originalData === null}>
                Import
              </Button>
            </Stack>
          )}
        </Stack>
      )}

      {error && (
        <GraphQLErrorNotice
          errors={error.graphQLErrors}
          networkError={error.networkError}
        />
      )}
    </PageContainer>
  );
}
