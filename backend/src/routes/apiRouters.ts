/** @format */

import express from 'express';
import authRouter from './auth.routes';
import userRouter from './user.routes';
import ideaRouter from './founder.idea.routes';
import skillerStartupRouter from './skiller.startups.routes';
import skillerApplicationRouter from './skiller.applications.routes';
import founderApplicationRouter from './founder.applications.routes';
import founderCollaborationRouter from './founder.collaboration.routes';
import founderDashboardRouter from './founder.dashboard.routes';
import founderVerificationRouter from './founder.verification.routes';
import adminVerificationRouter from './admin.verification.routes';
import skillerVerificationRouter from './skiller.verification.routes';
import skillerCollaboration from './skiller.collaboration.routes';
import chatRouter from './chats.routes';
import investorStartupRouter from './investor.startups.routes';
import investorApplicationRouter from './investor.application.routes';
import investorCollaborationRouter from './investor.collaboration.routes';
import contractRouter from './contracts.routes';
import notificationRouter from './notification.routes';
import founderTeamInsight from './founder.team.insight.routes';

const router = express();

router.use('/auth', authRouter);
router.use('/user', userRouter);
router.use('/ideas', ideaRouter);

router.use('/statups/chat', chatRouter);
router.use('/startups/contracts', contractRouter);

router.use('/founder', founderApplicationRouter);
router.use('/founder', founderCollaborationRouter);
router.use('/founder', founderDashboardRouter);
router.use('/founder', founderTeamInsight);
router.use('/founder', founderVerificationRouter);

router.use('/skiller', skillerStartupRouter);
router.use('/skiller', skillerApplicationRouter);
router.use('/skiller', skillerVerificationRouter);
router.use('/skiller', skillerCollaboration);

router.use('/investor', investorStartupRouter);
router.use('/investor', investorApplicationRouter);
router.use('/investor', investorCollaborationRouter);

router.use('/admin', adminVerificationRouter);

router.use('/notifications', notificationRouter);

export default router;
