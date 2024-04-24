import type { Request, Response } from 'express';

import { DatasetManager } from '../services/data/Dataset';

export async function indexDataSet(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;
    const dataSetManager = new DatasetManager();
    const dataSet = await dataSetManager.findById(dataSetId);
    if (dataSet) {
      console.log(`indexing dataset ${dataSetId}...`);
      await dataSetManager.index(dataSetId);
      await dataSetManager.updateStatus(dataSet.id, 'indexed');
      console.log(`indexing dataset ${dataSetId}: done`);

      res.json({ message: 'indexed' }).end();
    } else res.status(404).send("DataSet can't be found");
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
