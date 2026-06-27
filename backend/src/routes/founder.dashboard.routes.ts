/** @format */

import express from 'express';
import { isAuthenticated } from '../middleware/auth';
import { handleGetFounderAnalytics } from '../controllers/founder.dashboard.controllers';

const founderDashboardRouter = express.Router();

founderDashboardRouter.get(
  '/dashboard/analytics',
  isAuthenticated,
  handleGetFounderAnalytics,
);

export default founderDashboardRouter;
