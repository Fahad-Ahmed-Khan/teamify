/** @format */

import { Types } from 'mongoose';

type TaskStatus = 'todo' | 'in_progress' | 'completed';

type TaskPriority = 'low' | 'medium' | 'high';

export interface ICreateTask {
  title: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date;
  assignedTo?: Types.ObjectId;
  createdBy: Types.ObjectId;
  startup: Types.ObjectId;
}

export interface IUpdateTask {
  _id: Types.ObjectId;
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  dueDate?: Date | null;
  assignedTo?: Types.ObjectId | null;
}
