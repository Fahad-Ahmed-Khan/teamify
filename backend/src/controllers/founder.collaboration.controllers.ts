/** @format */

import { Request, Response } from 'express';
import asyncHandler from '../utils/asyncHandler';
import ErrorHandler from '../utils/errorHandler';
import {
  createAnnouncement,
  createTask,
  deleteAnnouncement,
  deleteTask,
  getAllAnnouncement,
  getAllTeamMembers,
  getTasksByStartup,
  updateAnnouncement,
  updateTask,
} from '../services/founder.collaboration.services';
import { CreateAnnouncementType } from '../types/collaborationTypes';
import { ICreateTask, IUpdateTask } from '../types/taskTypes';

export const handleGetTeamMembers = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = req.user;

    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    const data = await getAllTeamMembers(id);

    res.status(200).json({
      data: data,
    });
  },
);

export const handleCreateAnnouncement = asyncHandler(
  async (req: Request, res: Response) => {
    const user = req.user;
    const { title, description, startup, postedBy } =
      req.body as CreateAnnouncementType;
    const file = req.file;

    if (!user) {
      throw new ErrorHandler('Unauthorized', 401);
    }

    if (!title || !description || !startup || !postedBy) {
      throw new ErrorHandler('Missing required fields', 400);
    }

    if (user.id.toString() !== postedBy) {
      throw new ErrorHandler(
        'You are not authorized to post for this user',
        403,
      );
    }

    const announcement = await createAnnouncement({
      title,
      description,
      startup,
      postedBy,
      file: file as Express.Multer.File,
    });

    res.status(201).json({
      success: true,
      message: 'Announcement created successfully',
      data: announcement,
    });
  },
);

export const handleUpdateAnnouncement = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = req.user;
    const { title, description } = req.body as Partial<CreateAnnouncementType>;
    const file = req.file;
    if (!user) {
      throw new ErrorHandler(
        'Authentication required to update announcements',
        401,
      );
    }

    const announcement = await updateAnnouncement(id, {
      title,
      description,
      file: file as Express.Multer.File,
    });

    res.status(200).json({
      success: true,
      message: 'Announcement update successfully',
      data: announcement,
    });
  },
);

export const handleDeleteAnnouncement = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = req.user;
    if (!user) {
      throw new ErrorHandler(
        'Authentication required to delete announcements',
        401,
      );
    }

    await deleteAnnouncement(id);

    res.status(200).json({
      success: true,
      message: 'Announcement deleted successfully',
    });
  },
);

export const handleGetAllAnnouncement = asyncHandler(
  async (req: Request, res: Response) => {
    const { id } = req.params;
    const user = req.user;
    if (!user) {
      throw new ErrorHandler(
        'Authentication required to get all announcements',
        401,
      );
    }

    const data = await getAllAnnouncement(id);

    res.status(200).json({
      success: true,
      data: data,
    });
  },
);

export const handleCreateTask = asyncHandler(async (req, res) => {
  const user = req.user;
  const {
    title,
    description,
    startup,
    assignedTo,
    createdBy,
    dueDate,
    priority,
    status,
  } = req.body as ICreateTask;

  if (!user) {
    throw new ErrorHandler('Unauthorized', 401);
  }

  if (
    !title ||
    !description ||
    !startup ||
    !assignedTo ||
    !createdBy ||
    !dueDate ||
    !priority ||
    !status
  ) {
    throw new ErrorHandler('Missing required fields', 400);
  }

  const task = await createTask({
    title,
    description,
    status,
    priority,
    dueDate,
    assignedTo,
    createdBy,
    startup,
  });

  res.status(201).json({ success: true, data: task });
});

export const handleUpdateTask = asyncHandler(async (req, res) => {
  const user = req.user;
  const { id } = req.params;
  const data = req.body as IUpdateTask;
  if (!user) {
    throw new ErrorHandler('Unauthorized', 401);
  }

  const updatedTask = await updateTask(id, data);
  res.status(200).json({ success: true, data: updatedTask });
});

export const handleDeleteTask = asyncHandler(async (req, res) => {
  const user = req.user;
  const { id } = req.params;
  if (!user) {
    throw new ErrorHandler('Unauthorized', 401);
  }
  await deleteTask(id);
  res.status(204).json({ success: true, message: 'Task deleted successfully' });
});

export const handleGetTasksByStartup = asyncHandler(async (req, res) => {
  const user = req.user;
  const { id } = req.params;
  if (!user) {
    throw new ErrorHandler('Unauthorized', 401);
  }
  const tasks = await getTasksByStartup(id);
  res.status(200).json({ success: true, data: tasks });
});
