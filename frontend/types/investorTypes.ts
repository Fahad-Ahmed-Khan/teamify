export interface InvestorStartupType {
  _id: string;
  id: string;
  title: string;
  tagline: string;
  description: string;
  industry: string;
  stage: string;
  targetMarket: string;
  website: string;
  competitiveAdvantage: string;
  timeline: string;
  pitchDeckUrl: string;
  collaborationTerms: string;
  requiredSkills: string[];
  fundingRequired: number;
  equityOffered: number;
  matchScore: number;
  founder: {
    fullName: string;
    founderName: string;
    isVerified: boolean;
  };
}
