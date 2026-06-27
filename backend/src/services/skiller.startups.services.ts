/** @format */

import axios from 'axios';
import Applications from '../models/Applications';
import Idea from '../models/Idea';
import User from '../models/User';
// import User from '../models/User';
import ErrorHandler from '../utils/errorHandler';
// import axios from 'axios';

type StartupMatch = {
  startupId: string;
  title: string;
  score: number;
};

//Type for the entire response
type MatchResponse = {
  data: StartupMatch[];
};

interface AxiosMatchResponse {
  data: MatchResponse; // The response data from your server
  status: number;
  statusText: string;
  headers: unknown;
  config: unknown;
}

export const getSkillerStartupById = async (id: string) => {
  const startupIdea = await Idea.findById(id).populate(
    'founder',
    'fullName isVerified',
  );
  if (!startupIdea) {
    throw new ErrorHandler(`No Idea found with startup idea id: ${id} `, 404);
  }
  return startupIdea;
};

export const getSkillerStartup = async (
  skillerId: string,
  searchTerm: string | undefined,
  industries: string | undefined,
  stages: string | undefined,
) => {
  const user = await User.findById(skillerId);

  const startups = await Idea.find();

  const formattedStartups = startups.map((s) => ({
    id: s._id.toString(),
    title: s.title,
    requiredSkills: s.requiredSkills,
  }));

  const skillerPayload = {
    skills: user?.skills,
    bio: user?.bio || '',
    startups: formattedStartups,
  };

  const response: AxiosMatchResponse = await axios.post(
    'http://localhost:5000/match-skillers',
    skillerPayload,
  );

  const matches = response.data.data;
  const matchedIds = matches.map((m) => m.startupId);
  const matchedStartups = await Idea.find({
    _id: { $in: matchedIds },
  })
    .populate('founder', 'fullName')
    .lean();

  const result = matches.map((m) => {
    const fullData = matchedStartups.find(
      (s) => s._id.toString() === m.startupId,
    );
    return {
      ...fullData,
      matchScore: m.score,
    };
  });

  // Optional: filter by search, stage, industry
  const finalFiltered = result.filter((startup) => {
    const matchesSearch =
      !searchTerm ||
      [
        startup.title,
        startup.description,
        startup.collaborationTerms,
        startup.competitiveAdvantage,
      ].some((text) => text?.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStage = !stages || startup.stage === stages;
    const matchesIndustry = !industries || startup.industry === industries;

    return matchesSearch && matchesStage && matchesIndustry;
  });

  return finalFiltered;
};

// export const getSkillerStartup = async (
//   searchTerm: string | undefined,
//   industries: string | undefined,
//   stages: string | undefined,
// ) => {
//   // eslint-disable-next-line @typescript-eslint/no-explicit-any
//   const filter: any = {};
//   const onCondition = [];

//   if (searchTerm) {
//     onCondition.push(
//       { title: { $regex: searchTerm, $options: 'i' } },
//       { description: { $regex: searchTerm, $options: 'i' } },
//       { collaborationTerms: { $regex: searchTerm, $options: 'i' } },
//       { competitiveAdvantage: { $regex: searchTerm, $options: 'i' } },
//     );
//   }

//   if (stages) {
//     onCondition.push({ stage: { $regex: stages, $options: 'i' } });
//   }

//   if (industries) {
//     onCondition.push({ industry: { $regex: industries, $options: 'i' } });
//   }

//   if (onCondition.length) {
//     // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
//     filter.$or = onCondition;
//   }

//   if (filter) {
//     // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
//     return await Idea.find(filter)
//       .populate('founder', 'fullName role isVerified')
//       .lean();
//   } else {
//     return await Idea.find()
//       .populate('founder', 'fullName role isVerified')
//       .lean();
//   }
// };

export const getJoinedStartupsForSkiller = async (skillerId: string) => {
  const applications = await Applications.find({
    applicant: skillerId,
    applicantRole: 'skiller',
    status: 'accepted',
  }).populate({
    path: 'startup',
    populate: {
      path: 'founder',
    },
  });

  const startups = applications.map((app) => app.startup);
  return startups;
};
