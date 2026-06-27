/** @format */

export interface PitchDeckType {
  url: string;
  key: string;
}

export interface FounderType {
  _id: string; // Use string, not ObjectId, in frontend
  fullName: string;
}

export interface StartupIdeaType {
  _id: string;
  title: string;
  tagline: string;
  description: string;
  industry: string;
  stage: string;
  targetMarket: string;
  competitiveAdvantage: string;
  fundingRequired: number;
  equityOffered: number;
  website: string;
  timeline: string;
  pitchDeck: PitchDeckType;
  collaborationTerms: string;
  requiredSkills: string[];
  status: 'draft' | 'published' | 'archived'; // Optional: Enum if applicable
  founder: FounderType;
  views: number;
  interestedUsers: string[];
  createdAt: string; // Use ISO string format on frontend
  updatedAt: string;
  teamMembers: string[];
}
