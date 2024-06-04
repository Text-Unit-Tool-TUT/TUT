import type { Request, Response } from 'express';

import { DatasetManager } from '../services/data/Dataset';
import { DataSetStatusEnum } from '../types';

export async function indexDataSet(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;
    const dataSetManager = new DatasetManager();
    const dataSet = await dataSetManager.findById(dataSetId);
    if (dataSet) {
      console.log(`indexing dataset ${dataSetId}...`);
      await dataSetManager.index(dataSet.slug);
      await dataSetManager.updateStatus(dataSet.id, DataSetStatusEnum.IndexUpdated);
      console.log(`indexing dataset ${dataSetId}: done`);

      res.json({ message: 'indexed' }).end();
    } else res.status(404).send("DataSet can't be found");
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
