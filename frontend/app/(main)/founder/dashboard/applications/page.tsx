"use client";

import React, { useEffect, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";

import {
  useGetAllStartupApplicationsByFounderQuery,
  useUpdateStartupApplicationStatusMutation,
} from "@/store/features/founder/founderStartupApplicationApi";
import CardSkeleton from "@/components/CardSkeleton/CardSkeleton";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, XCircle, User, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import { ApplicationsType } from "@/types/application";
import toast from "react-hot-toast";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { CiLink } from "react-icons/ci";
import { BsPatchCheckFill } from "react-icons/bs";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

interface StageColor {
  idea: string;
  prototype: string;
  mvp: string;
  revenue: string;
  scaling: string;
}

const STAGE_COLORS: StageColor = {
  idea: "bg-gray-500",
  prototype: "bg-blue-500",
  mvp: "bg-purple-500",
  revenue: "bg-green-500",
  scaling: "bg-rose-500",
} as const;

const STATUS_ICONS = {
  pending: <Clock className="w-4 h-4" />,
  accepted: <CheckCircle2 className="w-4 h-4" />,
  rejected: <XCircle className="w-4 h-4" />,
};

const STATUS_COLORS = {
  pending: "bg-yellow-100 text-yellow-800 hover:bg-yellow-100",
  accepted: "bg-green-100 text-green-800 hover:bg-green-100",
  rejected: "bg-red-100 text-red-800 hover:bg-red-100",
};

const ApplicationsPage = () => {
  return (
   <RoleGuard allowedRoles={[ROLES.FOUNDER]}>
     <div className="space-y-6">
      <Applications />
    </div>
   </RoleGuard>
  );
};

const Applications = () => {
  const { data, isLoading } = useGetAllStartupApplicationsByFounderQuery();
  const [open, setOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] =
    useState<ApplicationsType | null>(null);

  const startups = data?.data;

  const handleApplicationDialogOpen = (application: ApplicationsType) => {
    setOpen(true);
    setSelectedApplication(application);
  };

  return (
    <div className="flex-1 flex-col p-6 space-y-6">
      {open && (
        <ApplicationsDialog
          isOpen={open}
          onClose={setOpen}
          application={selectedApplication}
        />
      )}
      <PageHeader />
      {isLoading ? (
        <div className="">
          <CardSkeleton />
        </div>
      ) : (
        <div>
          {startups && startups.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data?.data?.map((application) => (
                <Card
                  key={application._id}
                  className="hover:shadow-lg transition-shadow h-full flex flex-col"
                >
                  <div className="relative flex-1">
                    <div
                      className={`h-full ${
                        application.startup.stage === "prototype"
                          ? "bg-blue-500 w-1/3"
                          : application.startup.stage === "beta"
                          ? "bg-purple-500 w-2/3"
                          : "bg-green-500 w-full"
                      }`}
                    ></div>
                  </div>
                  <div className="flex items-center justify-between px-4 mb-3 ">
                    <Badge
                      className={`${
                        STAGE_COLORS[application.status]
                      } flex items-center gap-1 px-3 py-1 rounded-full`}
                    >
                      {STATUS_ICONS[application.status]}
                      <span className="capitalize">{application.status}</span>
                    </Badge>

                    <Badge
                      variant="secondary"
                      className={`flex items-center gap-1 px-3 py-1 rounded-full`}
                    >
                      <span className="capitalize">
                        {application?.applicantRole}
                      </span>
                    </Badge>
                  </div>
                  <CardHeader className="">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between">
                        <div className="pr-4">
                          <h3 className="text-lg font-bold line-clamp-2">
                            {application.startup.title}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1 line-clamp-2">
                            {application.startup.tagline}
                          </p>
                        </div>
                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center shrink-0">
                          <span className="text-lg font-bold text-blue-600">
                            {application.startup.title.charAt(0)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="">
                    <div className="flex flex-wrap gap-2 mb-4">
                      {application.startup.requiredSkills
                        .slice(0, 4)
                        .map((skill, i) => (
                          <Badge
                            key={i}
                            variant="outline"
                            className="px-3 py-1 text-xs bg-gray-50 border-gray-200"
                          >
                            {skill}
                          </Badge>
                        ))}
                      {application.startup.requiredSkills.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{application.startup.requiredSkills.length - 4}
                        </Badge>
                      )}
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500 mt-2">
                      <span>Applied </span>
                      <span className="capitalize">
                        {application.startup.stage} stage
                      </span>
                    </div>
                  </CardContent>
                  <CardFooter className="pt-0 px-6 pb-4 flex-col gap-4">
                    <Button
                      onClick={() => handleApplicationDialogOpen(application)}
                      className="w-full flex items-center justify-center cursor-pointer"
                    >
                      View Applications
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState />
          )}
        </div>
      )}
    </div>
  );
};

const PageHeader = () => (
  <div className="bg-primary-foreground px-6 py-4 rounded-lg">
    <h1 className="text-lg font-semibold mb-2">Startup Applications</h1>
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="/founder/dashboard">Dashboard</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink href="/startups">Startups</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Applications</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  </div>
);

const EmptyState = () => (
  <div className="flex flex-col items-center justify-center py-12 border rounded-lg">
    <div className="text-center space-y-2">
      <h3 className="text-lg font-medium">No applications found</h3>
      <p className="text-sm text-muted-foreground">
        You haven&apos;t received any applications yet.
      </p>
    </div>
  </div>
);

interface ApplicationsDialogProps {
  isOpen: boolean;
  onClose: (isOpen: boolean) => void;
  application: ApplicationsType | null;
}

const ApplicationsDialog = ({
  isOpen,
  onClose,
  application,
}: ApplicationsDialogProps) => {
  const [updateStatus, { isSuccess, isError, error }] =
    useUpdateStartupApplicationStatusMutation();

  const handleUdpateStatus = (status: string, applicationId: string) => {
    updateStatus({
      applicationId: applicationId,
      data: {
        status: status,
      },
    });
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success("Application status update");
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
  });

  if (!application) return;

  return (
    <div>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center shrink-0">
                <span className="text-lg font-bold text-blue-600">
                  {application.startup.title.charAt(0)}
                </span>
              </div>
              <div>
                <h2>{application.startup.title}</h2>
                <p className="text-sm text-muted-foreground font-normal">
                  {application.startup.tagline}
                </p>
              </div>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-medium">
                  {application.applicantRole === "skiller"
                    ? "Skiller Details"
                    : "Investor Details"}
                </h3>
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                    <User className="w-6 h-6" />
                  </div>
                  {application.applicant.isVerified && (
                    <span className="flex items-center gap-2 border rounded-sm p-2">
                      <span className="text-sm">Verified</span>{" "}
                      <BsPatchCheckFill className="text-green-400" size={20} />
                    </span>
                  )}
                </div>
                <div>
                  <h4 className="font-medium">
                    {application.applicant.fullName}
                  </h4>
                  <a
                    href={`mailto:${application.applicant.email}`}
                    className="text-sm text-primary hover:underline flex items-center gap-1 mt-1"
                  >
                    <Mail className="w-4 h-4" />
                    {application.applicant.email}
                  </a>
                </div>
                <div>
                  <h4 className="font-medium">
                    {application.applicantRole === "skiller"
                      ? "Portfolio Link"
                      : "Investor Profile"}
                  </h4>
                  <a
                    href={`${application.applicant.portfolio}`}
                    className="text-sm text-primary hover:underline flex items-center gap-1 mt-1"
                    target="_blank"
                  >
                    <CiLink className="w-4 h-4" />
                    {application.applicant.portfolio}
                  </a>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="font-medium">Application Details</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Status
                    </span>
                    <Badge
                      className={`${
                        STATUS_COLORS[application?.status]
                      } flex items-center gap-1 px-3 py-1 rounded-full`}
                    >
                      {STATUS_ICONS[application?.status]}
                      <span className="capitalize">{application?.status}</span>
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Applied On
                    </span>
                    <span className="text-sm">
                      {new Date(application?.appliedAt).toDateString()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Startup Stage
                    </span>
                    <span className="text-sm capitalize">
                      {application.startup.stage}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            {application.applicantRole === "skiller" ? (
              <div className="space-y-3">
                <h3 className="font-medium">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {application.applicant.skills?.map((skill, i) => (
                    <Badge key={i} variant="outline" className="text-sm">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            ) : (
              <div></div>
            )}

            <div className="flex gap-3 pt-4">
              <Button
                onClick={() => handleUdpateStatus("rejected", application._id)}
                variant={"secondary"}
                className="border cursor-pointer"
              >
                Reject
              </Button>
              <Button
                onClick={() => handleUdpateStatus("accepted", application._id)}
                className="cursor-pointer"
              >
                Accept
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default ApplicationsPage;
