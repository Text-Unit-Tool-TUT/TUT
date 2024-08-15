import type { Request, Response } from 'express';

import { DatasetManager } from '../services/data/Dataset';

export async function indexDataSet(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;
    const dataSetManager = new DatasetManager();
    const dataSet = await dataSetManager.findById(dataSetId);
    if (dataSet) {
      const indexationDone = await dataSetManager.index(dataSet.slug);
      if (indexationDone) res.json({ message: 'indexed' }).end();
      else res.status(500).json({ message: 'Error: dataSet could not be indexed.' });
    } else res.status(404).send("DataSet can't be found");
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
