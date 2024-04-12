import axios from "axios";
import { FC, useState } from "react";

import { Button } from "@keystone-ui/button";
import { Stack } from "@keystone-ui/core";

import { ImportReport } from "../../rest/import";
import { DataSetInDataTasks } from "../pages/data-tasks";

export const ImportOriginalData: FC<{ dataSet: DataSetInDataTasks }> = ({
  dataSet,
}) => {
  const [report, setReport] = useState<ImportReport | null>(null);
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
          try {
            const resp = await axios.get<ImportReport>(
              `/rest/import/${dataSet.id}`
            );
            setReport(resp.data);
          } catch (error) {
            console.error(error);
            //TODO use Notice
          }
        }}
      >
        Import
      </Button>
      {report && (
        <textarea
          style={{
            border: "1px solid black",
            width: "100%",
            height: "50vh",
          }}
          disabled
          value={JSON.stringify(report, null, 2)}
        />
      )}
    </Stack>
  );
};
