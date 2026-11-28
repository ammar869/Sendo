import { Express } from 'express';
import swaggerUi from 'swagger-ui-express';
import * as yaml from 'yamljs';
import path from 'path';

const openApiPath = path.join(__dirname, 'docs', 'openapi.yaml');
const swaggerDocument = yaml.load(openApiPath);

export function setupSwagger(app: Express) {
  app.use(
    '/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerDocument, {
      customCss: '.swagger-ui .topbar { display: none }',
      customSiteTitle: 'Sendo API Docs',
    })
  );
}