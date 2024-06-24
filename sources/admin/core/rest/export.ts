import type { Request, Response } from 'express';

import { DatasetManager } from '../services/data/Dataset';

export async function exportData(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;
    const dataSetManager = new DatasetManager();
    const file = await dataSetManager.exportData(dataSetId);
    res.json({ file }).end();
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
