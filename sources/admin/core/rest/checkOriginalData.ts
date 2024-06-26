import type { Request, Response } from 'express';

import { DatasetManager } from '../services/data/Dataset';
import { scheduleRestart } from '../utils/restart';

export async function checkOriginalData(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;
    const dataSetManager = new DatasetManager();
    const report = await dataSetManager.generateExtraFieldsSchema(dataSetId);
    if (report) {
      res.json(report).end();
      if (report.headersErrors.length === 0) {
        // Because we generate the extra fields definition, we need to regenerate the keystone schema
        // so a restart is needed
        console.log('killing myself');
        scheduleRestart();
      }
    } else res.status(404).send("DataSet can't be found");
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
