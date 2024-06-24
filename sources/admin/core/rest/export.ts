import type { Request, Response } from 'express';

import { DatasetManager } from '../services/data/Dataset';

export async function exportData(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;
    const dataSetManager = new DatasetManager();
    const dataSet = await dataSetManager.findById(dataSetId);
    const link = await dataSetManager.exportData(dataSet.id);
    res.json({ link }).end();
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
