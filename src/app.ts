import express, { Request, Response, NextFunction } from 'express';
import { errorHandler, notFoundHandler } from './core/middleware';
import authRoutes from './modules/auth/auth.routes';

export function createApp() {
  const app = express();

  app.use(express.json());

  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
  });

  app.use('/api/auth', authRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
