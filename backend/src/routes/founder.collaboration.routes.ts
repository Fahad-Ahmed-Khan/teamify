/** @format */

import express from 'express';
import { authorizedRoles, isAuthenticated } from '../middleware/auth';
import {
  handleCreateAnnouncement,
  handleCreateTask,
  handleDeleteAnnouncement,
  handleDeleteTask,
  handleGetAllAnnouncement,
  handleGetTasksByStartup,
  handleGetTeamMembers,
  handleUpdateAnnouncement,
  handleUpdateTask,
} from '../controllers/founder.collaboration.controllers';
import multer from 'multer';

const upload = multer();

const founderCollaborationRouter = express.Router();

founderCollaborationRouter.get(
  '/collaborations/startup/teams/:id',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleGetTeamMembers,
);

founderCollaborationRouter.post(
  '/collaborations/startup/announcement/create',
  upload.single('file'),
  isAuthenticated,
  authorizedRoles(['founder']),
  handleCreateAnnouncement,
);

founderCollaborationRouter.put(
  '/collaborations/startup/announcement/update/:id',
  upload.single('file'),
  isAuthenticated,
  authorizedRoles(['founder']),
  handleUpdateAnnouncement,
);

founderCollaborationRouter.delete(
  '/collaborations/startup/announcement/delete/:id',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleDeleteAnnouncement,
);

founderCollaborationRouter.get(
  '/collaborations/startup/:id/announcement/list',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleGetAllAnnouncement,
);

founderCollaborationRouter.post(
  '/collaborations/startups/tasks',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleCreateTask,
);
founderCollaborationRouter.patch(
  '/collaborations/startups/tasks/:id',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleUpdateTask,
);

founderCollaborationRouter.delete(
  '/collaborations/startups/tasks/:id',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleDeleteTask,
);

founderCollaborationRouter.get(
  '/collaborations/startups/:id/tasks',
  isAuthenticated,
  authorizedRoles(['founder']),
  handleGetTasksByStartup,
);

export default founderCollaborationRouter;
