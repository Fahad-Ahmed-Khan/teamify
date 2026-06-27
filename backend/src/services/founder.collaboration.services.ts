/** @format */

import Announcement from '../models/Anouncement';
import Idea from '../models/Idea';
import { CreateAnnouncementType } from '../types/collaborationTypes';
import config from '../config/config';
import {
  deleteImageFromCloudinary,
  uploadFile,
} from '../utils/cloudinaryFileHandler';
import ErrorHandler from '../utils/errorHandler';
import { ICreateTask, IUpdateTask } from '../types/taskTypes';
import { Task } from '../models/Task';

export const getAllTeamMembers = async (startupId: string) => {
  return await Idea.findById(startupId)
    .populate('founder', 'fullName email profilePicture') // Populate founder details
    .populate({
      path: 'teamMembers.user',
      model: 'User',
      select: 'fullName email profilePicture role equity joinedAt', // Fields to display for team members
    });
};

export const createAnnouncement = async (data: CreateAnnouncementType) => {
  const filePath = `${config.CLOUDINARY_IMAGES_FOLDER_NAME}/announcements/${data.startup}`;

  let fileData: { url: string; key: string } | undefined;

  if (data.file) {
    const { public_id, secure_url } = await uploadFile(data.file, filePath);
    fileData = {
      url: secure_url,
      key: public_id,
    };
  }

  return await Announcement.create({
    title: data.title,
    description: data.description,
    file: fileData,
    startup: data.startup,
    postedBy: data.postedBy,
  });
};

export const updateAnnouncement = async (
  id: string,
  data: Partial<CreateAnnouncementType>,
) => {
  let fileData: { url: string; key: string } | undefined;

  const announcement = await Announcement.findById(id);
  if (!announcement) throw new ErrorHandler('Announcement not found', 404);

  const filePath = `${config.CLOUDINARY_IMAGES_FOLDER_NAME}/announcements/${announcement.startup}`;

  if (data.file) {
    const { public_id, secure_url } = await uploadFile(data.file, filePath);
    fileData = {
      url: secure_url,
      key: public_id,
    };
    if (fileData) {
      if (announcement.file.key) {
        await deleteImageFromCloudinary(announcement.file.key);
      }
    }
  }

  const updatePayload = {
    title: data.title ?? announcement.title,
    description: data.description ?? announcement.description,
    ...(fileData && { file: fileData }),
  };

  return await Announcement.findByIdAndUpdate(id, updatePayload, { new: true });
};

export const deleteAnnouncement = async (id: string) => {
  const announcement = await Announcement.findById(id);
  if (!announcement) throw new ErrorHandler('Announcement not found', 404);
  if (announcement.file.key) {
    await deleteImageFromCloudinary(announcement.file.key);
  }
  await Announcement.findByIdAndDelete(id);
};

export const getAllAnnouncement = async (id: string) => {
  return await Announcement.find({ startup: id });
};

export const getTasksByStartup = async (startupId: string) => {
  return await Task.find({ startup: startupId })
    .populate('assignedTo', 'fullName email')
    .populate('createdBy', 'fullName email');
};

export const createTask = async (data: ICreateTask) => {
  return await Task.create({
    title: data.title,
    description: data.description,
    status: data.status,
    priority: data.priority,
    dueDate: data.dueDate,
    startup: data.startup,
    assignedTo: data.assignedTo,
    createdBy: data.createdBy,
  });
};

export const updateTask = async (
  taskId: string,
  updates: Partial<IUpdateTask>,
) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new ErrorHandler('Task not found', 404);
  }
  return await Task.findByIdAndUpdate(taskId, updates, {
    new: true,
    runValidators: true,
  });
};

export const deleteTask = async (taskId: string) => {
  return await Task.findByIdAndDelete(taskId);
};
