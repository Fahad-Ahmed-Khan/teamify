/** @format */

// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { Request } from 'express';

interface AuthenticatedUser {
  id: string;
  email: string;
  role: UserRole;
}

declare global {
  namespace Express {
    interface Request {
      user?: AuthenticatedUser;
    }
  }
}
