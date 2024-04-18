import type { Context } from '.keystone/types';
import type { Request, Response } from 'express';

import { DatasetManager } from '../services/data/Dataset';
import { DataSetInSession } from '../types';

export async function importOriginalData(req: Request, res: Response) {
  try {
    // This was added by the context middleware in ../keystone.ts
    const { context } = req as typeof req & { context: Context };
    const { dataSetId } = req.params;
    // check auth
    if (
      context.session.data.role === 'serverAdmin' ||
      (context.session.data.role === 'datasetAdmin' &&
        context.session.data.datasets.find((d: DataSetInSession) => d.id === dataSetId))
    ) {
      const dataSetManager = new DatasetManager();
      const report = await dataSetManager.generateExtraFieldsSchema(dataSetId);
      if (report) {
        res.json(report).end();
        if (report.headersErrors.length === 0) {
          // insert data to be done after restart
          console.log('DataSet ready for insert, restart keystone');
          //kill itself to trigger a restart
          console.log('killing myself');
          process.exit();
        }
      } else res.status(404).send("DataSet can't be found");
    } else {
      res.status(401).send('This route requires admin rights on targeted dataSet').end();
    }
  } catch (error) {
    console.error(error);
    res.status(500).send(error).end();
  }
}
