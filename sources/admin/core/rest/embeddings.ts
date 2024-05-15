import type { Request, Response } from 'express';
import { last, sortBy } from 'lodash';
import { exec as _exec } from 'node:child_process';
import util from 'node:util';
import pm2 from 'pm2';

import { DatasetManager } from '../services/data/Dataset';
import { DataSetStatusEnum } from '../types';

const exec = util.promisify(_exec);

const embeddingsPm2Name = (slug: string) => `${slug}_embeddings`;

export async function generateEmbeddings(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;

    const dataSetManager = new DatasetManager();
    const dataSet = await dataSetManager.findById(dataSetId);

    if (dataSet) {
      // generate embeddings for newly created textunit
      //TODO: call pm2.start instead ?
      await exec(
        `npm run --silent pm2 -- start "./core/services/embeddings/.venv/bin/python ./core/services/embeddings/embeddings.py ${dataSet.slug}" --no-autorestart --name ${embeddingsPm2Name(dataSet.slug)}`,
      );
      const message = `Generating embeddings for ${dataSet.slug}...`;
      console.log(message);
      res.json({ message }).end();
    } else res.status(404).send("DataSet can't be found");
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}

export async function getEmbeddingsProcessStatus(req: Request, res: Response) {
  try {
    const { dataSetId } = req.params;

    const dataSetManager = new DatasetManager();
    const dataSet = await dataSetManager.findById(dataSetId);

    if (dataSet) {
      if (dataSet.status === DataSetStatusEnum.DataImported) {
        // ask pm2 for processes status
        const { stdout } = await exec(`npm run --silent pm2 -- jlist`);

        const pm2List = JSON.parse(stdout) as (pm2.ProcessDescription & {
          pm2_env: { created_at: number };
        })[];
        const embeddingsProcesses = pm2List.filter(
          (p) => p.name === embeddingsPm2Name(dataSet.slug),
        );

        if (embeddingsProcesses.length === 0) res.json({ status: 'never_started' }).end();
        else {
          const lastProcess = last(sortBy(embeddingsProcesses, (p) => p.pm2_env?.created_at));
          res.json({ status: lastProcess?.pm2_env.status }).end();
        }
      } else {
        if (dataSet.status === DataSetStatusEnum.EmbeddingsDone) res.json({ status: 'done' }).end();
      }
    } else res.status(404).send("DataSet can't be found");
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
