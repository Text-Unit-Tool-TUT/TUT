import type { Request, Response } from 'express';
import { exec as _exec } from 'node:child_process';
import util from 'node:util';

import { DatasetManager } from '../services/data/Dataset';

const exec = util.promisify(_exec);

const reductionPm2Name = (slug: string) => `${slug}_reduction`;

export async function reduceEmbeddings(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;

    const dataSetManager = new DatasetManager();
    const dataSet = await dataSetManager.findById(dataSetId);

    if (dataSet) {
      // generate embeddings for newly created textunit
      //TODO: call pm2.start instead ?
      await exec(
        `npm run --silent pm2 -- start "./core/services/embeddings/.venv/bin/python ./core/services/embeddings/reduction.py ${dataSetId}" --no-autorestart --name ${reductionPm2Name(dataSet.slug)}`,
      );
      const message = `Reducing embeddings for ${dataSet.slug} (${dataSetId})}...`;
      console.log(message);
      res.json({ message }).end();
    } else res.status(404).send("DataSet can't be found");
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
