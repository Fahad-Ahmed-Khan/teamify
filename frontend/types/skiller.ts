
export interface SkillerStartupType {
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
  matchScore: number;
  founder: {
    fullName: string;
    founderName: string;
    isVerified: boolean;
  };
}
