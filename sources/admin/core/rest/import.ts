import type { Request, Response } from 'express';

import { DatasetManager } from '../services/data/Dataset';
import { DataSetStatusEnum } from '../types';

export async function importOriginalData(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;

    const dataSetManager = new DatasetManager();
    const dataSet = await dataSetManager.findById(dataSetId);

    if (dataSet.status >= DataSetStatusEnum.DataChecked) {
      res.json({ message: 'DataSet ready for insert, restart keystone' }).end();
      // insert data to be done after restart

      // TODO: add a new status to trigger insertion at start-up

      //kill itself to trigger a restart
      console.log('killing myself');
      process.exit();
    } else res.status(400).send('DataSet is not ready for import please check data format first');
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
