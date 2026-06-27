/** @format */

import express from 'express';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';
import {
  handleInvestorApplyToStartup,
  handleGetInvestorApplications,
  handleSkillerWithdrawApplication,
} from '../controllers/investor.application.controllers';

const investorApplicationRouter = express.Router();

investorApplicationRouter.post(
  '/startups/join',
  isAuthenticated,
  authorizedRoles(['investor']),
  handleInvestorApplyToStartup,
);

investorApplicationRouter.post(
  '/startups/applications/withdrawn',
  isAuthenticated,
  authorizedRoles(['investor']),
  handleSkillerWithdrawApplication,
);

investorApplicationRouter.get(
  '/startups/applications/list',
  isAuthenticated,
  authorizedRoles(['investor']),
  handleGetInvestorApplications,
);

export default investorApplicationRouter;
