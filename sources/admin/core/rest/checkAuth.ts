import type { Context } from '.keystone/types';
import type { NextFunction, Request, Response } from 'express';
import { DataSetInSession } from '../types';

export const hasRestAPIAccess = (req: Request, res: Response, next: NextFunction) => {
  // This was added by the context middleware in ../keystone.ts
  const { context } = req as typeof req & { context: Context };
  const { dataSetId } = req.params;

  if (
    context.session.data.role === 'serverAdmin' ||
    (context.session.data.role === 'datasetAdmin' &&
      context.session.data.datasets.find((d: DataSetInSession) => d.id === dataSetId))
  ) {
    next();
  } else {
    res.status(401).send('This route requires admin rights on targeted dataSet').end();
  }
};
