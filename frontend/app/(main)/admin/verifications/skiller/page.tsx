"use client";

import {
  useGetAllVerificationsByAdminQuery,
  useUpdateVerificationStatusMutation,
} from "@/store/features/admin/adminVerificationApi";
import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import toast from "react-hot-toast";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";

const Verification = () => {
  const { data, refetch } = useGetAllVerificationsByAdminQuery({
    role: "skiller",
  });
  const [updateStatus, { isLoading, isSuccess, isError, error }] =
    useUpdateVerificationStatusMutation();

  const verifications = data?.data || [];

  const handleStatusChange = async (
    id: string,
    status: "approved" | "rejected"
  ) => {
    try {
      await updateStatus({ id, status }).unwrap();
    } catch (error) {
      console.error("Failed to update status:", error);
    }
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Status updated successfully");
      refetch();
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
  }, [error, isError, isSuccess, refetch]);

  return (
    <div className="flex-1 flex-col p-6 space-y-6">
      <div className="bg-primary-foreground px-6 py-8 rounded-lg">
        <h1 className="text-2xl font-semibold mb-2">Skiller Verification</h1>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Founder</TableHead>
            <TableHead>Document</TableHead>
            <TableHead>Submitted</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {verifications.map((request) => (
            <TableRow key={request._id}>
              <TableCell>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarImage src={request.user?.profilePicture?.url} />
                    <AvatarFallback>
                      {request.user.fullName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{request.user.fullName}</p>
                    <p className="text-sm text-muted-foreground">
                      {request.user.email}
                    </p>
                  </div>
                </div>
              </TableCell>
              <TableCell>
                <a
                  href={request.document?.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 hover:underline"
                >
                  View Document
                </a>
              </TableCell>
              <TableCell>
                {format(new Date(request.createdAt), "PPpp")}
              </TableCell>
              <TableCell>
                <Badge>{request.status}</Badge>
              </TableCell>
              <TableCell>
                {request.status === "pending" && (
                  <div className="flex gap-2">
                    <Button
                      disabled={isLoading}
                      onClick={() =>
                        handleStatusChange(request._id, "approved")
                      }
                      size="sm"
                    >
                      Approve
                    </Button>
                    <Button
                      disabled={isLoading}
                      onClick={() =>
                        handleStatusChange(request._id, "rejected")
                      }
                      size="sm"
                      variant="destructive"
                    >
                      Reject
                    </Button>
                  </div>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default Verification;
