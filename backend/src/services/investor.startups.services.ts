/** @format */

import Idea from '../models/Idea';
import ErrorHandler from '../utils/errorHandler';

export const getInvestorsStartupById = async (id: string) => {
  const startupIdea = await Idea.findById(id).populate(
    'founder',
    'fullName isVerified',
  );
  if (!startupIdea) {
    throw new ErrorHandler(`No Idea found with startup idea id: ${id} `, 404);
  }
  return startupIdea;
};

export const getInvestorsStartup = async (
  searchTerm: string | undefined,
  industries: string | undefined,
  stages: string | undefined,
) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const filter: any = {};
  const onCondition = [];

  if (searchTerm) {
    onCondition.push(
      { title: { $regex: searchTerm, $options: 'i' } },
      { description: { $regex: searchTerm, $options: 'i' } },
      { collaborationTerms: { $regex: searchTerm, $options: 'i' } },
      { competitiveAdvantage: { $regex: searchTerm, $options: 'i' } },
    );
  }

  if (stages) {
    onCondition.push({ stage: { $regex: stages, $options: 'i' } });
  }

  if (industries) {
    onCondition.push({ industry: { $regex: industries, $options: 'i' } });
  }

  if (onCondition.length) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    filter.$or = onCondition;
  }

  if (filter) {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    return await Idea.find(filter)
      .populate({
        path: 'founder',
        select: 'fullName role isVerified',
        match: { isVerified: true },
      })
      .lean();
  } else {
    return await Idea.find()
      .populate({
        path: 'founder',
        select: 'fullName role isVerified',
        match: { isVerified: true },
      })
      .lean();
  }
};
