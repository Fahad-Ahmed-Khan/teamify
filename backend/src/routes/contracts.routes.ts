/** @format */

import express from 'express';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';
import {
  handleCreateContract,
  handleGetAllContracts,
  handleSignedContract,
} from '../controllers/contracts.controllers';
const contractRouter = express.Router();

contractRouter.post(
  '/create',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleCreateContract,
);

contractRouter.put(
  '/signed/:contractId',
  isAuthenticated,
  authorizedRoles(['founder', 'skiller']),
  handleSignedContract,
);

contractRouter.get(
  '/',
  isAuthenticated,
  authorizedRoles(['founder', 'skiller']),
  handleGetAllContracts,
);

export default contractRouter;
