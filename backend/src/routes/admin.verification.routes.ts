/** @format */

import express from 'express';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';
import { handleAdminGetAllVerifications } from '../controllers/admin.verification.controllers';
import { handleUpdateVerificationStatus } from '../controllers/founder.verification.controllers';

const adminVerificationRouter = express.Router();

adminVerificationRouter.get(
  '/verifications',
  isAuthenticated,
  authorizedRoles(['admin']),
  handleAdminGetAllVerifications,
);
adminVerificationRouter.patch(
  '/verifications/:id/status',
  isAuthenticated,
  handleUpdateVerificationStatus,
);

export default adminVerificationRouter;
