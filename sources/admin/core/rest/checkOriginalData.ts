import type { Request, Response } from 'express';

import { DatasetManager } from '../services/data/Dataset';

export async function checkOriginalData(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;
    const dataSetManager = new DatasetManager();
    const report = await dataSetManager.generateExtraFieldsSchema(dataSetId);
    if (report) {
      res.json(report).end();
      if (report.headersErrors.length === 0) {
        // insert data to be done after restart
        console.log('DataSet ready for insert');
      }
    } else res.status(404).send("DataSet can't be found");
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
