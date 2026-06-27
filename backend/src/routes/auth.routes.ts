/** @format */

import express from 'express';
import {
  changedPassword,
  handleForgetPassword,
  handleResetPassword,
  loginUser,
  logoutUser,
  refreshToken,
  registerUser,
} from '../controllers/auth.controllers';
import { isAuthenticated } from '../middleware/auth';

const authRouter = express.Router();

authRouter.post('/register', registerUser);
authRouter.post('/login', loginUser);
authRouter.post('/forget-password', handleForgetPassword);
authRouter.put('/reset-password', handleResetPassword);
authRouter.put('/update-password', isAuthenticated, changedPassword);

authRouter.get('/logout', logoutUser);
authRouter.get('/refresh-token', refreshToken);

export default authRouter;
