/** @format */

import express from 'express';
import {
  getUserDetail,
  updaterUserProfile,
} from '../controllers/user.controllers';
import { isAuthenticated } from '../middleware/auth';
import multer from 'multer';

const userRouter = express.Router();
const upload = multer();

userRouter.put(
  '/update',
  upload.single('file'),
  isAuthenticated,
  updaterUserProfile,
);

userRouter.get('/me', isAuthenticated, getUserDetail);

export default userRouter;
