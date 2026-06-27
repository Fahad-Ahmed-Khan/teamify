/** @format */

import { NextFunction, Request, Response } from 'express';
import ErrorHandler from '../utils/errorHandler';
import { JsonWebTokenError, TokenExpiredError } from 'jsonwebtoken';

export const errorHandler = (
  error: Error | ErrorHandler,
  _req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _next: NextFunction,
) => {
  if (error instanceof JsonWebTokenError) {
    return res.status(401).json({
      message: error.message,
      status: 'error',
    });
  }
  if (error instanceof TokenExpiredError) {
    return res.status(401).json({
      message: 'Token is expired',
      status: 'error',
    });
  }
  if (error instanceof ErrorHandler) {
    return res.status(error.statusCode).json({
      message: error.message,
      status: 'error',
    });
  }

  return res.status(500).json({
    status: 'error',
    message: error.message,
  });
};
