/** @format */

import express from 'express';
import {
  handleGetSkillerApplications,
  handleSkillerApplyToStartup,
  handleSkillerWithdrawApplication,
} from '../controllers/skiller.applications.controllers';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';

const skillerApplicationRouter = express.Router();

skillerApplicationRouter.post(
  '/startups/join',
  isAuthenticated,
  authorizedRoles(['skiller']),
  handleSkillerApplyToStartup,
);

skillerApplicationRouter.post(
  '/startups/applications/withdrawn',
  isAuthenticated,
  authorizedRoles(['skiller']),
  handleSkillerWithdrawApplication,
);

skillerApplicationRouter.get(
  '/startups/applications/list',
  isAuthenticated,
  authorizedRoles(['skiller']),
  handleGetSkillerApplications,
);

export default skillerApplicationRouter;
