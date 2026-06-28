"use client";

import React from "react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useGetTasksByStartupQuery } from "@/store/features/founder/founderCollaborationApi";
import CardSkeleton from "@/components/CardSkeleton/CardSkeleton";
import { TaskType } from "@/types/task";

const Tasks = ({ id }: { id: string }) => {
  const { data, isLoading } = useGetTasksByStartupQuery(id);
  const tasks = data?.data;
  console.log("Task ===> ", tasks);

  return (
    <div className="w-full py-10 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Tasks</h2>
      </div>
      {isLoading ? (
        <CardSkeleton />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-4">
          {tasks?.map((task: TaskType) => (
            <Card
              key={task._id}
              className="relative shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle>{task.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-sm text-muted-foreground text-justify">
                  {task.description || "No description"}
                </p>
                <div className="flex items-center gap-2">
                  <Badge variant="outline">{task.status}</Badge>
                  <Badge variant="secondary">{task.priority}</Badge>
                </div>
              </CardContent>
              <CardFooter>
                <p className="text-xs text-muted-foreground">
                  Due: {task.dueDate}
                </p>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tasks;
