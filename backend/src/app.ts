import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { env } from './config/env';
import routes from './routes';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { trackClick } from './controllers/affiliateController';
import { asyncHandler } from './utils/http';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);
  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
  app.use(
    cors({
      origin: env.clientOrigin.split(',').map((o) => o.trim()),
      credentials: true,
    })
  );
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(cookieParser());
  if (env.nodeEnv !== 'test') app.use(morgan('dev'));

  app.use(
    rateLimit({
      windowMs: 60 * 1000,
      limit: 300,
      standardHeaders: true,
      legacyHeaders: false,
    })
  );

  // Uploaded creator content. Local disk in the prototype; object storage later.
  app.use('/uploads', express.static(path.resolve(__dirname, '../uploads')));

  app.use('/api', routes);

  // Public affiliate redirect: kalaa.app/r/PRIYA82 -> the merchant product page.
  // Sits outside /api because creators paste this link into their bios.
  app.get('/r/:code', asyncHandler(trackClick));

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
