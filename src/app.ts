import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import { errorHandler, notFoundHandler } from './core/middleware';
import { logger } from './core/utils/logger';
import { setupSwagger } from './docs/swagger';
import authRoutes from './modules/auth/auth.routes';
import { usersRoutes } from './modules/users';
import { messagesRoutes } from './modules/messages';
import { notificationsRoutes } from './modules/notifications';
import { devicesRoutes } from './modules/devices';

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN ?? true, credentials: true }));
  app.use(express.json());

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: { code: 'RATE_LIMITED', message: 'Too many requests' } },
  });
  app.use(limiter);

  app.use((req: Request, _res: Response, next: NextFunction) => {
    logger.info({ method: req.method, url: req.url, ip: req.ip }, 'Request');
    next();
  });

  app.get('/health', (_req: Request, res: Response) => {
    res.status(200).json({ status: 'ok' });
  });

  setupSwagger(app);

  app.use('/api/auth', authRoutes);
  app.use('/api/users', usersRoutes);
  app.use('/api/messages', messagesRoutes);
  app.use('/api/notifications', notificationsRoutes);
  app.use('/api/devices', devicesRoutes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}