import * as Boom from '@hapi/boom';
import * as express from 'express';
import { ValidateError } from 'tsoa';

// Generic interface for errors
interface Error {
  status?: number;
  fields?: string[];
  message: string;
  name: string;
  stack?: string;
}

/**
 * Inspect an error and compute /get the status code.
 * Default code is 500.
 */
function getErrorStatusCode(error: Error): number {
  if (error instanceof ValidateError) {
    return 422;
  }
  if (Boom.isBoom(error)) {
    return error.output.statusCode;
  }
  return 500;
}

/**
 * Express middleware inspect the error and construct
 * a custom error http response.
 */
export function errorHandler(
  err: Error,
  _req: express.Request,
  res: express.Response,
  next: express.NextFunction,
): void {
  const code = getErrorStatusCode(err);
  const body = {
    name: err.name,
    message: err.message || 'An error occurred',
    fields: err.fields || undefined,
    stack: process.env.NODE_ENV !== 'production' ? err.stack : undefined,
    code,
  };
  res.status(code).json(body);
  next();
}
