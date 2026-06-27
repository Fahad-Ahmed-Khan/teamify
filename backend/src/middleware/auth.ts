/** @format */

import { NextFunction, Request, Response } from 'express';
import ErrorHandler from '../utils/errorHandler';
import jwt from 'jsonwebtoken';
import config from '../config/config';
import { UserRole } from '../models/User';

interface JwtPayload {
  user: {
    id: string;
    email: string;
    role: string;
  };
  iat: number;
  exp: number;
}

export const isAuthenticated = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const access_token = req.cookies.user_access_token as string;

  if (!access_token) {
    throw new ErrorHandler('Login to access this resources', 401);
  }

  const decode = jwt.verify(
    access_token,
    config.ACCESS_TOKEN_SECRET,
  ) as JwtPayload;

  if (!decode) {
    throw new ErrorHandler('JWT token is invalid', 400);
  }

  req.user = {
    id: decode.user.id,
    email: decode.user.email,
    role: decode.user.role as UserRole,
  };

  next();
};

export const authorizedRoles = (roles: string[]) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    if (!roles.includes(req?.user?.role.toLowerCase())) {
      //  @typescript-eslint/no-unsafe-member-access
      return next(
        new ErrorHandler(
          // eslint-disable-next-line @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
          `Role ${req?.user?.role.toLowerCase()} is not allowed to access this resources`,
          403,
        ),
      );
    }
    next();
  };
};
