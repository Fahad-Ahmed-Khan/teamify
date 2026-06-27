/** @format */

import Applications, { ApplicationStatus } from '../models/Applications';
import Idea from '../models/Idea';
import ErrorHandler from '../utils/errorHandler';

export const getAllApplicationsForFounderStartups = async (
  founderId: string,
) => {
  const founderStartups = await Idea.find({ founder: founderId }).select('_id');
  const startupIds = founderStartups.map((startup) => startup._id);

  const applicationsList = await Applications.find({
    startup: { $in: startupIds },
  }).populate('startup applicant');

  return applicationsList;
};

export const updateApplicationStatus = async (
  applicationId: string,
  status: ApplicationStatus,
) => {
  const application = await Applications.findById(applicationId);

  if (!application) {
    throw new ErrorHandler(
      `No application found with ID: ${applicationId}. Please verify the application ID and try again.`,
      404,
    );
  }

  const startup = await Idea.findById(application?.startup);
  if (!startup) {
    throw new ErrorHandler(
      `The startup associated with this application (ID: ${application?.startup}) could not be found. The startup may have been deleted.`,
      404,
    );
  }

  if (status === 'accepted') {
    if (application.applicantRole === 'skiller') {
      const isAlreadyMember = startup.teamMembers.some(
        (member) =>
          member?.user?.toString() === application.applicant.toString(),
      );

      if (isAlreadyMember) {
        throw new ErrorHandler(
          `This user is already a team member of the startup.`,
          400,
        );
      }

      startup?.teamMembers.push({
        user: application.applicant,
        joinedAt: Date.now(),
      });
    } else if (application.applicantRole === 'investor') {
      const isAlreadyMember = startup.interestedUsers.some(
        (member) =>
          member?.user?.toString() === application.applicant.toString(),
      );

      if (isAlreadyMember) {
        throw new ErrorHandler(
          `This user is already an investor in the startup.`,
          400,
        );
      }

      startup.interestedUsers.push({
        user: application.applicant,
        joinedAt: Date.now(),
      });
    }
  }

  application.status = status;
  await startup.save();
  await application.save();

  return true;
};
