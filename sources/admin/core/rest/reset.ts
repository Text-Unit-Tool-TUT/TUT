import type { Request, Response } from 'express';

import { DatasetManager } from '../services/data/Dataset';

export const resetDataSet = async (req: Request, res: Response) => {
  try {
    const { dataSetId } = req.params;

    const dataSetManager = new DatasetManager();
    const dataSet = await dataSetManager.findById(dataSetId);
    if (dataSet) {
      await dataSetManager.reset(dataSet);
      res.json({ message: 'DataSet reset, ready for new data file version, restarting' }).end();
      // Because we remove the extra fields definition, we need to regenerate the keystone schema
      // so a restart is needed
      console.log('killing myself');
      process.exit();
    } else res.status(404).send("DataSet can't be found");
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
};
