/** @format */

import express from 'express';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';
import {
  handleGettAllApplicationsForFounderStartups,
  handleUpdateApplicationStatus,
} from '../controllers/founder.applications.controllers';

const founderApplicationRouter = express.Router();

founderApplicationRouter.get(
  '/startups/applications/list',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleGettAllApplicationsForFounderStartups,
);

founderApplicationRouter.put(
  '/startups/applications/:applicationId/status',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleUpdateApplicationStatus,
);

export default founderApplicationRouter;
