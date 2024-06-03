import express, {
  Request as ExRequest,
  Response as ExResponse,
  NextFunction,
  json,
  urlencoded,
} from 'express';
import swaggerUi from 'swagger-ui-express';
import { ValidateError } from 'tsoa';

import { errorHandler } from './errorHandler';
import { RegisterRoutes } from './generated/routes';

export const app = express();

// Use body parser to read sent json payloads
app.use(urlencoded({ extended: true }));
app.use(json());

// Expose Swagger doc endpoint
app.use('/api/swagger', swaggerUi.serve, async (_req: ExRequest, res: ExResponse) => {
  return res.send(swaggerUi.generateHTML(await import('./generated/swagger.json')));
});

// Expose swagger.json
app.use('/api/swagger.json', swaggerUi.serve, async (_req: ExRequest, res: ExResponse) => {
  return res.send(JSON.stringify(await import('./generated/swagger.json')));
});

RegisterRoutes(app);

// Improve errors handling
app.use(errorHandler);
