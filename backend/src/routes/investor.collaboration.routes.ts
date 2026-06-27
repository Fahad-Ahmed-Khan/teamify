/** @format */

import express from 'express';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';
import {
  handleGetTeamMembers,
  handleGetAllAnnouncement,
  handleGetTasksByStartup,
} from '../controllers/investor.collaboration.controllers';

const investorCollaborationRouter = express.Router();

investorCollaborationRouter.get(
  '/collaborations/startup/teams/:id',
  isAuthenticated,
  authorizedRoles(['investor']),
  handleGetTeamMembers,
);

investorCollaborationRouter.get(
  '/collaborations/startup/:id/announcement/list',
  isAuthenticated,
  authorizedRoles(['investor']),
  handleGetAllAnnouncement,
);

investorCollaborationRouter.get(
  '/collaborations/startups/:id/tasks',
  isAuthenticated,
  authorizedRoles(['investor']),
  handleGetTasksByStartup,
);

export default investorCollaborationRouter;
