/** @format */

import express, { Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import compression from 'compression';
import path from 'path';
import config from './config/config';
import router from './routes/apiRouters';
import { errorHandler } from './middleware/error';

const app = express();

app.use(helmet());

app.use(
  compression({
    level: 9,
    threshold: 1000000,
  }),
);

app.use(express.static(path.join(__dirname, '../', 'public')));
app.use(cookieParser());

app.use(
  cors({
    origin: config.FRONTEND_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  }),
);

app.use(express.json({ limit: '50mb' }));

app.use('/api/v1', router);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  errorHandler(err, req, res, next);
});

export default app;
