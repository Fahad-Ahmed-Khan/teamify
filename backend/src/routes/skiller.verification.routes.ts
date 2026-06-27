/** @format */

import express from 'express';
import multer from 'multer';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';
import { handleSkillerVerificationDocs } from '../controllers/skiller.verification.controllers';

const skillerVerificationRouter = express.Router();
const upload = multer();

skillerVerificationRouter.post(
  '/verification',
  upload.single('file'),
  isAuthenticated,
  authorizedRoles(['skiller']),
  handleSkillerVerificationDocs,
);

export default skillerVerificationRouter;
