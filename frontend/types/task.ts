import { UserType } from "./user";

export  type TaskStatus = 'todo' | 'in_progress' | 'completed';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface TaskType {
  _id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  dueDate: string;
  assignedTo: UserType;
  createdBy: UserType;
  startup: string;
  timestamp: string;
}
