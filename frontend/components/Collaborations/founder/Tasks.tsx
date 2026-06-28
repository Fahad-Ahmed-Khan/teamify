"use client";

import React, { useEffect, useState } from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CalendarDaysIcon,
  Loader2,
  PencilIcon,
  Plus,
  Trash2Icon,
} from "lucide-react";
import {
  useCreateTaskMutation,
  useDeleteTaskMutation,
  useGetAllTeamMembersQuery,
  useGetTasksByStartupQuery,
} from "@/store/features/founder/founderCollaborationApi";
import CardSkeleton from "@/components/CardSkeleton/CardSkeleton";
import { Controller, useForm } from "react-hook-form";
import { TaskPriority, TaskStatus, TaskType } from "@/types/task";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

const Tasks = ({ id }: { id: string }) => {
  const { data, isLoading, refetch } = useGetTasksByStartupQuery(id);
  const [deleteTask, { isLoading: isDeleteLoading, isSuccess }] =
    useDeleteTaskMutation();

  console.log("Taks ===> ", data);

  const [openDeleteAlert, setDeleteAlert] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string>();

  const [open, setOpen] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const tasks = data?.data;

  const handleConfirmDeleteTask = (id: string) => {
    setDeleteAlert(true);
    setSelectedTaskId(id);
  };

  const handleDeleteTask = () => {
    deleteTask(selectedTaskId);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Task is deleted successfully");
      setDeleteAlert(false);
      refetch();
    }
  }, [isSuccess, refetch]);

  return (
    <div className="w-full py-10 space-y-6">
      {user && (
        <NewTask
          open={open}
          setOpen={setOpen}
          startupId={id}
          createdBy={user?._id}
        />
      )}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Tasks</h2>
        <Button onClick={() => setOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add New Task
        </Button>
      </div>
      {isLoading ? (
        <CardSkeleton />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4">
          {tasks?.map((task: TaskType) => (
            <Card
              key={task._id}
              className="relative flex flex-col justify-between shadow-md hover:shadow-lg transition-all duration-200 hover:-translate-y-1 group border-l-4"
            >
              <CardHeader className="pb-2 space-y-2">
                <div className="flex justify-between items-start">
                  <CardTitle className="text-lg font-bold line-clamp-2 text-slate-800 ">
                    {task.title}
                  </CardTitle>
                  <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -mt-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-muted-foreground hover:text-primary"
                      onClick={() => console.log("Edit", task)}
                    >
                      <PencilIcon className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                      onClick={() => handleConfirmDeleteTask(task._id)}
                    >
                      <Trash2Icon className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
                {task.dueDate && (
                  <div className="flex items-center text-sm text-muted-foreground">
                    <CalendarDaysIcon className="h-4 w-4 mr-1" />
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </div>
                )}
              </CardHeader>

              <CardContent className="py-2">
                <p className="text-sm text-muted-foreground line-clamp-3 mb-3">
                  {task.description || "No description provided"}
                </p>

                <div className="flex flex-wrap gap-2 mb-2">
                  <Badge
                    variant={
                      task.status === "Completed" ? "default" : "outline"
                    }
                    className={cn({
                      "bg-green-100 text-green-800":
                        task.status === "Completed",
                      "bg-blue-100 text-blue-800":
                        task.status === "In Progress",
                      "bg-gray-100 text-gray-800":
                        task.status === "Not Started",
                    })}
                  >
                    {task.status}
                  </Badge>
                  <Badge
                    variant="outline"
                    className={cn({
                      "bg-red-100 text-red-800": task.priority === "High",
                      "bg-yellow-100 text-yellow-800":
                        task.priority === "Medium",
                      "bg-green-100 text-green-800": task.priority === "Low",
                    })}
                  >
                    {task.priority}
                  </Badge>
                </div>

                {task.assignedTo && (
                  <div className="flex items-center mt-2">
                    <Avatar className="h-6 w-6 mr-2">
                      <AvatarImage src={task.assignedTo.profilePicture?.url} />
                      <AvatarFallback>
                        {task.assignedTo.fullName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm">
                      Assigned to {task.assignedTo.fullName}
                    </span>
                  </div>
                )}
              </CardContent>

              <CardFooter className="pt-0 pb-4 px-4">
                <div className="w-full flex justify-between items-center text-xs text-muted-foreground">
                  <span>
                    Created: {new Date(task?.timestamp).toLocaleDateString()}
                  </span>
                </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}

      <AlertDialog open={openDeleteAlert}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this task?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete the task and Team members will no
              longer be able to view this update.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeleteAlert(false)}>
              Keep Task
            </AlertDialogCancel>
            <AlertDialogAction onClick={() => handleDeleteTask()}>
              {isDeleteLoading ? "Deleting..." : "Delete Permanently"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

interface NewTaskProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  startupId: string;
  createdBy: string;
}

interface FormInput {
  title: string;
  description: string;
  status: TaskStatus;
  assignedTo: string;
  priority: TaskPriority;
  dueDate: Date | null; // Allow null for no due date
}

const NewTask = ({ open, setOpen, startupId, createdBy }: NewTaskProps) => {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    reset,
  } = useForm<FormInput>({
    defaultValues: {
      title: "",
      description: "",
      status: "todo",
      priority: "medium",
      dueDate: null,
    },
  });

  const { data, isLoading: isTeamMemberLoading } =
    useGetAllTeamMembersQuery(startupId);
  const [createTask, { isLoading, isSuccess, isError, error }] =
    useCreateTaskMutation();
  const teamMembersData = data?.data;

  const onSubmit = async (data: FormInput) => {
    const taskData = {
      ...data,
      startup: startupId,
      createdBy,
    };
    await createTask(taskData).unwrap();
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Task is assigned successfully");
      reset();
      setOpen(false);
    }
    if (isError) {
      if (error && "data" in error) {
        const errorMessage = (error as FetchBaseQueryError).data as {
          message?: string;
        };
        toast.error(errorMessage.message || "An unknown error occurred");
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    }
  }, [error, isError, isSuccess, reset, setOpen]);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Create New Task</DialogTitle>
          <DialogDescription>
            Assign and schedule tasks for your team members
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            {/* Title Field */}
            <div className="space-y-2">
              <Label htmlFor="title" className="mb-2">
                Title*
              </Label>
              <Input
                id="title"
                placeholder="Task title"
                {...register("title", { required: "Title is required" })}
              />
              {errors.title && (
                <p className="text-sm text-destructive">
                  {errors.title.message}
                </p>
              )}
            </div>

            {/* Description Field */}
            <div className="space-y-2">
              <Label htmlFor="description" className="mb-2">
                Description
              </Label>
              <Textarea
                id="description"
                placeholder="Task details"
                rows={3}
                {...register("description")}
              />
            </div>

            {/* Priority and Status */}
            <div className="grid grid-cols-3 gap-2 mt-4">
              <div className="space-y-2">
                <Label>Priority*</Label>
                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label>Status*</Label>
                <Controller
                  name="status"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="todo">To Do</SelectItem>
                        <SelectItem value="in_progress">In Progress</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              <div className="space-y-2">
                <Label>Due Date</Label>
                <Input {...register("dueDate")} type="date" />
              </div>
            </div>

            {/* Assign To Field */}
            <div className="space-y-2">
              <Label>Assign To*</Label>
              <Controller
                name="assignedTo"
                control={control}
                rules={{ required: "Assignee is required" }}
                render={({ field }) => (
                  <Select onValueChange={field.onChange} value={field.value}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select team member" />
                    </SelectTrigger>
                    <SelectContent>
                      {isTeamMemberLoading ? (
                        <SelectItem value="loading" disabled>
                          Loading team members...
                        </SelectItem>
                      ) : (
                        teamMembersData?.teamMembers.map((member) => (
                          <SelectItem
                            key={member.user._id}
                            value={member.user._id}
                          >
                            {member.user.fullName}
                          </SelectItem>
                        ))
                      )}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.assignedTo && (
                <p className="text-sm text-destructive">
                  {errors.assignedTo.message}
                </p>
              )}
            </div>
          </CardContent>

          <CardFooter className="flex justify-between">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating...
                </>
              ) : (
                "Create Task"
              )}
            </Button>
          </CardFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default Tasks;
