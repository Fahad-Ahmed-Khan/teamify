/** @format */

export type CreateIdeaRequest = {
  title: string;
  tagline: string;
  description: string;
  industry: string;
  stage: string;
  targetMarket: string;
  competitiveAdvantage: string;
  fundingRequired?: number;
  equityOffered?: number;
  website?: string;
  timeline: string;
  pitchDeck?: Express.Multer.File;
  collaborationTerms: string;
  requiredSkills: string[];
  founderId: string;
};
