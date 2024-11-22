import cookieParser from 'cookie-parser';
import express, { Request as ExRequest, Response as ExResponse, json, urlencoded } from 'express';
import swaggerUi from 'swagger-ui-express';

import config from './config';
import { errorHandler } from './errorHandler';
import { RegisterRoutes } from './generated/routes';
import { DatasetsService } from './services/data/datasetsService';

export const app = express();

// Use body parser to read sent json payloads
app.use(urlencoded({ extended: true }));
app.use(json());
app.use(cookieParser());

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

// statics files
const datasetService = new DatasetsService();
const securedPath = /^\/(export|file|media)\/(\w*)\/.*$/;
app.use('/data', async (req, _res, next) => {
  const url = req.url;
  const mathRegex = securedPath.exec(url);
  if (mathRegex && mathRegex.length === 3) {
    const datasetId = mathRegex[2];
    try {
      const token = req.cookies['keystonejs-session'];

      await datasetService.getAndcheckDatasetAclById(datasetId, token);
    } catch (e) {
      next(e);
    }
  }
  next();
});
app.use('/data', express.static(config.dataFolder));
