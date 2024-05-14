import express, {
  Request as ExRequest,
  Response as ExResponse,
  NextFunction,
  json,
  urlencoded,
} from 'express';
import swaggerUi from 'swagger-ui-express';
import { ValidateError } from 'tsoa';

import { RegisterRoutes } from './generated/routes';

export const app = express();

// Use body parser to read sent json payloads
app.use(
  urlencoded({
    extended: true,
  }),
);
app.use(json());

// Expose Swagger doc endpoint
app.use('/api/swagger', swaggerUi.serve, async (_req: ExRequest, res: ExResponse) => {
  return res.send(swaggerUi.generateHTML(await import('./generated/swagger.json')));
});

// Expose swagger.json
app.use('/api/swagger.json', swaggerUi.serve, async (_req: ExRequest, res: ExResponse) => {
  return res.send(JSON.stringify(await import('./generated/swagger.json')));
});

// Improve errors handling
app.use((err: unknown, req: ExRequest, res: ExResponse, next: NextFunction): ExResponse | void => {
  if (err instanceof ValidateError) {
    console.warn(`Caught Validation Error for ${req.path}:`, err.fields);
    return res.status(422).json({
      message: 'Validation Failed',
      details: err?.fields,
    });
  }
  if (err instanceof Error) {
    return res.status(500).json({
      message: 'Internal Server Error',
    });
  }

  next();
});

RegisterRoutes(app);
