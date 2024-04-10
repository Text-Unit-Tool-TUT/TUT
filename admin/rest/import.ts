import type { Context } from ".keystone/types";
import { gql } from "@keystone-6/core/admin-ui/apollo";
import type { Request, Response } from "express";
import path from 'node:path';
import { readFile } from "xlsx";

import { last } from "lodash";
import { serverAdminOnly } from "../auth";
import { DataSetToImportQuery, DataSetToImportQueryVariables } from "../gql/graphql";
import config from "../keystone";

export async function importOriginalData(req: Request, res: Response) {
  try {
    // This was added by the context middleware in ../keystone.ts
    const { context } = req as typeof req & { context: Context };
    const { dataSetId } = req.params;

    // check auth
    if (serverAdminOnly(context.session) || (context.session.data.role === "datasetAdmin" && context.session.data.datasets.find(d => d.id === dataSetId))) {
      const data = await context.graphql.run<DataSetToImportQuery, DataSetToImportQueryVariables>({
        query: gql`query DataSetToImport($where: DataSetWhereUniqueInput!) {
      dataSet(where: $where) {
        originalData {
          filename
          url
        }
        name
        slug
        id
      }
    }`, variables: { where: { id: dataSetId } }
      });
      if (data && data.dataSet) {
        const { dataSet } = data
        if (dataSet.originalData && config.storage?.originalData && config.storage?.originalData.kind === "local") {

          // check file type
          const dataFilePath = path.join(config.storage.originalData.storagePath, dataSet.originalData.filename)

          const ext = last(dataSet.originalData.filename.split('.'))
          switch (ext) {
            case 'zip':
              //TODO
              res.send(501)
            case "xlsx":
            case 'ods':
              const data = readFile(dataFilePath)
              console.log(data.Workbook?.Sheets);
          }


          // check possible format
          // read and check headers
          // generate keystone data format

          res.json(dataSet);
        }
        else {
          res.status(400).send("This DataSet can't be imported as there are no original data file associated")

        }

      }
      else
        res.status(404)
    } else {
      res.status(401).send("This route requires admin rights on targeted dataSet")
    }
  } catch (error) {
    res.status(500).send(error)
  }
}