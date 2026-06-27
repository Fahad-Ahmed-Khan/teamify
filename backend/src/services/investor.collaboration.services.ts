/** @format */

import Idea from '../models/Idea';
import Announcement from '../models/Anouncement';
import { Task } from '../models/Task';

export const getAllTeamMembers = async (investorId: string) => {
  return await Idea.findById(investorId)
    .populate('founder', 'fullName email profilePicture') // Populate founder details
    .populate({
      path: 'teamMembers.user',
      model: 'User',
      select: 'fullName email profilePicture role equity joinedAt', // Fields to display for team members
    });
};

export const getAllAnnouncement = async (id: string) => {
  return await Announcement.find({ startup: id });
};

export const getTasksByStartup = async (startupId: string) => {
  return await Task.find({ startup: startupId })
    .populate('assignedTo', 'fullName email')
    .populate('createdBy', 'fullName email');
};
