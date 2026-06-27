/** @format */

import { Document, model, Schema, Types } from 'mongoose';

type TaskStatus = 'todo' | 'in_progress' | 'completed';

type TaskPriority = 'low' | 'medium' | 'high';

export interface ITask extends Document {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: Date;
  assignedTo: Types.ObjectId;
  createdBy: Types.ObjectId;
  startup: Types.ObjectId;
  timestamp: Date;
}

const taskSchema = new Schema<ITask>({
  title: { type: String, required: true },
  description: { type: String },
  status: {
    type: String,
    enum: ['todo', 'in_progress', 'completed'],
    default: 'todo',
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high'],
    default: 'medium',
  },
  dueDate: Date,
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
  createdBy: { type: Schema.Types.ObjectId, ref: 'User' },
  startup: { type: Schema.Types.ObjectId, ref: 'Idea', required: true },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export const Task = model('Task', taskSchema);
