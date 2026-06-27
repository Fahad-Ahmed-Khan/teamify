/** @format */
import Idea from '../models/Idea';
import Applications from '../models/Applications';
import ErrorHandler from '../utils/errorHandler';

export const investorApplyToStartup = async (
  userId: string,
  startupId: string,
) => {
  const startup = await Idea.findById(startupId);
  if (!startup) {
    throw new ErrorHandler(
      'The startup you are trying to join does not exist or may have been removed.',
      404,
    );
  }

  const existingApplications = await Applications.findOne({
    startup: startupId,
    applicant: userId,
  });

  if (existingApplications) {
    throw new ErrorHandler(
      'You ve already submitted a request to join this startup. ' +
        'Please wait for the team to review your application.',
      409,
    );
  }

  const newApplications = await Applications.create({
    startup: startupId,
    applicant: userId,
    applicantRole: 'investor',
  });
  return newApplications;
};

export const investorWithdrawApplication = async (
  userId: string,
  startupId: string,
): Promise<boolean> => {
  const startup = await Idea.findById(startupId);
  if (!startup) {
    throw new ErrorHandler(
      'The startup you are trying to withdraw from does not exist or may have been removed.',
      404,
    );
  }
  const application = await Applications.findOne({
    startup: startupId,
    applicant: userId,
    applicantRole: 'investor',
    status: 'pending',
  });

  if (!application) {
    throw new ErrorHandler(
      'No active application found to withdraw. You may have already withdrawn, been accepted/rejected, or never applied.',
      404,
    );
  }

  application.status = 'withdrawn';
  await application.save();
  return true;
};

export const getInvestorApplications = async (userId: string) => {
  return await Applications.find({
    applicant: userId,
    applicantRole: 'investor',
  }).populate('startup');
};
