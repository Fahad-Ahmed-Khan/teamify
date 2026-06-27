/** @format */

import express from 'express';
import { handleFounderVerificationDocs } from '../controllers/founder.verification.controllers';
import multer from 'multer';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';

const upload = multer();

const founderVerificationRouter = express.Router();

founderVerificationRouter.post(
  '/verification',
  upload.single('file'),
  isAuthenticated,
  authorizedRoles(['founder']),
  handleFounderVerificationDocs,
);

export default founderVerificationRouter;
