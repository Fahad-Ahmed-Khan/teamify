import { UserType } from "./user";

interface TeamMember {
  user: UserType;
  _id: string;
  joinedAt?: string;
  id: string;
}

export interface IdeaType {
  _id: string;
  title: string;
  tagline: string;
  industry: string;
  requiredSkills: string[];
  market: string;
  stage: string;
  funding: number;
  equity: number;
  website: string;
  timeline: string;
  pitchDeck: FileList | null;
  description: string;
  advantage: string;
  terms: string;
  teamMembers: TeamMember[];
}
