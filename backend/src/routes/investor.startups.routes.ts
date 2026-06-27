/** @format */

import express from 'express';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';
import {
  handleGetInvestorStartups,
  handleGetInvestorStartupsById,
} from '../controllers/investor.startups.controllers';

const investorStartupRouter = express.Router();

investorStartupRouter.get(
  '/startups/list',
  isAuthenticated,
  authorizedRoles(['investor']),
  handleGetInvestorStartups,
);

investorStartupRouter.get(
  '/startups/:id',
  isAuthenticated,
  authorizedRoles(['investor']),
  handleGetInvestorStartupsById,
);

export default investorStartupRouter;
