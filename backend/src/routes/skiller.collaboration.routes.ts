/** @format */

import express from 'express';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';
import {
  handleGetTeamMembers,
  handleGetAllAnnouncement,
  handleGetTasksByStartup,
} from '../controllers/skiller.collaboration.controllers';

const skillerCollaboration = express.Router();

skillerCollaboration.get(
  '/collaborations/startup/teams/:id',
  isAuthenticated,
  authorizedRoles(['skiller']),
  handleGetTeamMembers,
);

skillerCollaboration.get(
  '/collaborations/startup/:id/announcement/list',
  isAuthenticated,
  authorizedRoles(['skiller']),
  handleGetAllAnnouncement,
);

skillerCollaboration.get(
  '/collaborations/startups/:id/tasks',
  isAuthenticated,
  authorizedRoles(['skiller']),
  handleGetTasksByStartup,
);

export default skillerCollaboration;
