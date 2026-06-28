import { useGetTasksByFounderQuery } from "@/store/features/founder/founderCollaborationApi";
import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { UserX } from "lucide-react";

const Tasks = () => {
  const { data, isLoading } = useGetTasksByFounderQuery();

  const tasks = data?.data;

  console.log(tasks);

  if (isLoading) {
    return (
      <div className="w-full py-10 space-y-4">
        <Skeleton className="h-10 w-full" />
        {[...Array(3)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  if (!tasks?.length) {
    return (
      <div className="w-full py-10 flex flex-col items-center justify-center space-y-4 text-center">
        <div className="text-muted-foreground">
          <UserX className="w-12 h-12 mx-auto opacity-50" />
          <p className="mt-4 text-lg font-medium">No tasks yet</p>
          <p className="text-sm">Assigned tasks</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-10 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">Tasks </h2>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Description</TableHead>
              <TableHead>Assigned To</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Priority</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task._id}>
                <TableCell className="font-medium truncate">{task.title}</TableCell>
                 <TableCell>{task.description}</TableCell>
                 <TableCell>
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={task.assignedTo?.profilePicture?.url} />
                      <AvatarFallback>
                        {task.assignedTo.fullName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <span>{task.assignedTo.fullName}</span>
                  </div>
                </TableCell>
                 <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    task.status === 'completed' ? 'bg-green-100 text-green-800' :
                    task.status === 'in progress' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {task.status}
                  </span>
                </TableCell>
                 <TableCell>
                  {new Date(task.dueDate).toLocaleDateString()}
                </TableCell>
                <TableCell>
                  <span className={`px-2 py-1 rounded-full text-xs ${
                    task.priority === 'high' ? 'bg-red-100 text-red-800' :
                    task.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-green-100 text-green-800'
                  }`}>
                    {task.priority}
                  </span>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default Tasks;
