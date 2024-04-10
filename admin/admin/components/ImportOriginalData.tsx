import { FC } from "react";

import { Button } from "@keystone-ui/button";
import { Stack } from "@keystone-ui/core";

import axios from "axios";
import { DataSet } from "../../gql/graphql";
import { DataSetInDataTasks } from "../pages/data-tasks";

export const ImportOriginalData: FC<{ dataSet: DataSetInDataTasks }> = ({
  dataSet,
}) => {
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
        isDisabled={dataSet.originalData === null}
        onClick={async () => {
          const truc = await axios.get<DataSet>(`/rest/import/${dataSet.id}`);
          console.log(truc.data);
        }}
      >
        Import
      </Button>
    </Stack>
  );
};
