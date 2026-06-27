/** @format */

import express from 'express';
import {
  handleGetJoinedStartupsForSkiller,
  handleGetSkillerStartups,
  handleGetSkillerStartupsById,
} from '../controllers/skiller.startup.controllers';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';

const skillerStartupRouter = express.Router();

skillerStartupRouter.post(
  '/startups/join',
  isAuthenticated,
  authorizedRoles(['skiller']),
);

skillerStartupRouter.get(
  '/startups/list',
  isAuthenticated,
  authorizedRoles(['skiller']),
  handleGetSkillerStartups,
);

skillerStartupRouter.get(
  '/startups/:id',
  isAuthenticated,
  authorizedRoles(['skiller']),
  handleGetSkillerStartupsById,
);

skillerStartupRouter.get(
  '/startups/joined/list',
  isAuthenticated,
  authorizedRoles(['skiller']),
  handleGetJoinedStartupsForSkiller,
);

export default skillerStartupRouter;
