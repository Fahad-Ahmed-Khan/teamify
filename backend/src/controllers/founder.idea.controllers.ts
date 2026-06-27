/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import { CreateIdeaRequest } from '../types/ideaTypes';
import ErrorHandler from '../utils/errorHandler';
import {
  createStartupIdea,
  deleteStartupIdea,
  getFounderStartupById,
  getFounderStartups,
} from '../services/founder.idea.services';

export const handleCreateStartupIdea = asyncHandler(
  async (req: Request, res: Response) => {
    const {
      title,
      description,
      collaborationTerms,
      competitiveAdvantage,
      industry,
      stage,
      tagline,
      targetMarket,
      timeline,
      equityOffered,
      fundingRequired,
      website,
      requiredSkills,
    } = req.body as CreateIdeaRequest;

    if (!req.user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    let skillsArray: string[];

    try {
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      skillsArray =
        typeof requiredSkills == 'string'
          ? JSON.parse(requiredSkills)
          : requiredSkills;

      if (!Array.isArray(skillsArray)) {
        throw new Error('Skills must be an array');
      }
    } catch (error: unknown) {
      console.log(error);
      throw new ErrorHandler('Invalid skills format. Expected JSON array', 400);
    }

    const trimData = {
      title: title.trim(),
      description: description.trim(),
      collaborationTerms: collaborationTerms.trim(),
      competitiveAdvantage: competitiveAdvantage.trim(),
      industry: industry.trim(),
      stage: stage.trim(),
      tagline: tagline.trim(),
      targetMarket: targetMarket.trim(),
      timeline: timeline.trim(),
      equityOffered: equityOffered,
      fundingRequired: fundingRequired,
      website: website?.trim(),
      pitchDeck: req.file,
      founderId: req.user.id,
      requiredSkills: skillsArray.map((skill) => skill.trim()),
    };

    const newIdea = await createStartupIdea(trimData);

    res.status(201).json({
      message: 'Startup Idea created successfully',
      data: newIdea,
    });
  },
);

export const handleDeleteStartupIdea = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const id = req.params.id;

    await deleteStartupIdea(id);

    res.status(200).json({
      message: 'Start idea is deleted successfully',
      success: true,
    });
  },
);

export const handleGetFounderStartups = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    let { searchTerm, industry, stage } = req.query;

    searchTerm = typeof searchTerm === 'string' ? searchTerm : '';
    industry = typeof industry === 'string' ? industry : '';
    stage = typeof stage === 'string' ? stage : '';

    const ideasList = await getFounderStartups(
      req.user?.id,
      searchTerm,
      industry,
      stage,
    );

    res.status(200).json({
      data: ideasList,
    });
  },
);

export const handleGetFounderStartupById = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const id = req.params.id;

    const idea = await getFounderStartupById(id);

    res.status(200).json({
      data: idea,
    });
  },
);
