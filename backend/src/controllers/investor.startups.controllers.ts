/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import {
  getInvestorsStartup,
  getInvestorsStartupById,
} from '../services/investor.startups.services';

export const handleGetInvestorStartups = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    let { searchTerm, industry, stage } = req.query;

    searchTerm = typeof searchTerm === 'string' ? searchTerm : '';
    industry = typeof industry === 'string' ? industry : '';
    stage = typeof stage === 'string' ? stage : '';

    const startupIdea = await getInvestorsStartup(
      // req.user.id,
      searchTerm,
      industry,
      stage,
    );
    const startupList = startupIdea.map((startup) => ({
      _id: startup?._id?.toString(),
      title: startup.title,
      tagline: startup.tagline,
      industry: startup.industry,
      stage: startup.stage,
      pitchDeckUrl: startup?.pitchDeck?.url || '',
      collaborationTerms: startup.collaborationTerms,
      founder: {
        founderName: (startup.founder as unknown as { fullName: string })
          .fullName,
        isVerified: (startup.founder as unknown as { isVerified: string })
          .isVerified,
      },
    }));

    res.status(200).json({
      data: startupList,
    });
  },
);

export const handleGetInvestorStartupsById = asyncHandler(
  async (req: Request, res: Response) => {
    if (!req.user) {
      throw new ErrorHandler('Unauthorized', 401);
    }
    const id = req.params.id;
    const startup = await getInvestorsStartupById(id);

    const temp = {
      _id: startup._id.toString(),
      title: startup.title,
      tagline: startup.tagline,
      description: startup.description,
      industry: startup.industry,
      stage: startup.stage,
      targetMarket: startup.targetMarket,
      website: startup.website,
      competitiveAdvantage: startup.competitiveAdvantage,
      timeline: startup.timeline,
      equityOffered: startup.equityOffered,
      fundingRequired: startup.fundingRequired,
      pitchDeckUrl: startup?.pitchDeck?.url || '',
      collaborationTerms: startup.collaborationTerms,
      requiredSkills: startup.requiredSkills,
      founder: {
        founderName: (startup.founder as unknown as { fullName: string })
          .fullName,
        isVerified: (startup.founder as unknown as { isVerified: string })
          .isVerified,
      },
    };

    res.status(200).json({
      data: temp,
    });
  },
);
