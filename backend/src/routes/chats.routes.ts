/** @format */

import express from 'express';
import { isAuthenticated } from '../middleware/auth';
import {
  handleGetAllChats,
  handleUploadChatFile,
} from '../controllers/chat.controllers';
import multer from 'multer';

const upload = multer();
const chatRouter = express.Router();

chatRouter.post(
  '/upload-file',
  upload.single('file'),
  isAuthenticated,
  handleUploadChatFile,
);
chatRouter.get('/:id', isAuthenticated, handleGetAllChats);

export default chatRouter;
