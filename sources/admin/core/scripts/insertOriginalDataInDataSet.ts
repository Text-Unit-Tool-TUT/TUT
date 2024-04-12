import type { Context } from ".keystone/types";
import XLSX from "xlsx";
import { readOriginalFile } from "../datasetModel/readOriginalFile";
import { MODEL_NAMES } from "../datasetModel/specs";
import { loadExtraFieldsSpec } from "../schema.dataset";
import { taskInSeries } from "./utils";

interface DataSetPrisma {
  id: string,
  slug: string,
  originalData_filename: string | null
}


export const insertOriginalDataInDataSet = async (context: Context, dataSet: DataSetPrisma) => {

  const extraFieldsSpec = loadExtraFieldsSpec()
  if (dataSet.originalData_filename) {
    const extraFields = extraFieldsSpec[dataSet.slug].models;
    const data = readOriginalFile(dataSet.originalData_filename);
    if (data) {
      // loop on model
      // insertion strategy: leaf first to respect foreign key constraints
      taskInSeries(MODEL_NAMES.map(modelName => async () => {
        const sheet = data.Sheets[modelName]
        const rows = XLSX.utils.sheet_to_json<Record<string, string | number | null>>(sheet)
        await taskInSeries(rows.map((row) => async () => {
          //todo handle format for CSV and multiple values for all format
          try {
            //@ts-ignore
            await context.prisma[`${dataSet.slug}_${modelName}`].create({ data: row })
          } catch (error) {
            console.error(error)
          }
        }))
      }))
    } else {
      throw new Error(`dataSet ${dataSet.originalData_filename} can't be read`)
    }
  }
  else {
    throw new Error(`dataSet ${dataSet.slug} is not described in extraFields.json`)
  }

}