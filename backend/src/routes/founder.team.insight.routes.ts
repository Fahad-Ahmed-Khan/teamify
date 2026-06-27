/** @format */

import express from 'express';
import { isAuthenticated } from '../middleware/auth';
import {
  handleGetTasksByFounder,
  handleGetTeamPerformace,
  handleGetTimelineByFounder,
} from '../controllers/founder.team.insights.controllers';

const founderTeamInsight = express.Router();

founderTeamInsight.get(
  '/team-insight/tasks',
  isAuthenticated,
  handleGetTasksByFounder,
);

founderTeamInsight.get(
  '/team-insight/performace',
  isAuthenticated,
  handleGetTeamPerformace,
);

founderTeamInsight.get(
  '/team-insight/timeline',
  isAuthenticated,
  handleGetTimelineByFounder,
);

export default founderTeamInsight;
