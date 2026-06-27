/** @format */

import express from 'express';
import {
  handleCreateStartupIdea,
  handleDeleteStartupIdea,
  handleGetFounderStartupById,
  handleGetFounderStartups,
} from '../controllers/founder.idea.controllers';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';
import multer from 'multer';

const upload = multer();

const ideaRouter = express.Router();

ideaRouter.post(
  '/my/create',
  upload.single('file'),
  isAuthenticated,
  authorizedRoles(['founder']),
  handleCreateStartupIdea,
);

ideaRouter.delete(
  '/my/:id',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleDeleteStartupIdea,
);

ideaRouter.get(
  '/my/list',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleGetFounderStartups,
);
ideaRouter.get(
  '/my/:id',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleGetFounderStartupById,
);

export default ideaRouter;
