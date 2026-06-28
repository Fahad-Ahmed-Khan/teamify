"use client";

import {
  useGetSkillerStartupsApplicationsQuery,
  useSkillerWithdrawApplicationMutation,
} from "@/store/features/skiller/skillerApplicationApi";
import React, { useEffect } from "react";
import {
  Card,
  CardHeader,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Clock,
  CheckCircle2,
  XCircle,
  ChevronRight,
  AlertCircle,
} from "lucide-react";
import SkillerNavbar from "@/components/skiller/SkillerNavbar";
import toast from "react-hot-toast";
import Link from "next/link";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

const statusIcons = {
  pending: <Clock className="w-4 h-4" />,
  accepted: <CheckCircle2 className="w-4 h-4" />,
  rejected: <XCircle className="w-4 h-4" />,
};

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800",
  accepted: "bg-green-100 text-green-800",
  rejected: "bg-red-100 text-red-800",
};

const stageColors = {
  idea: "bg-gray-500",
  prototype: "bg-blue-500",
  beta: "bg-purple-500",
  launched: "bg-green-500",
};

const page = () => {
  return (
    <RoleGuard allowedRoles={[ROLES.SKILLER]}>
      <div className="">
      <SkillerNavbar />
      <SkillerStartupApplications />
    </div>
    </RoleGuard>
  );
};

const SkillerStartupApplications = () => {
  const router = useRouter();
  const { data, isLoading, isError, error } =
    useGetSkillerStartupsApplicationsQuery();

  const handleStartupClick = (id: string) => {
    router.push(`startups/${id}`);
  };

  if (isLoading) return <ApplicationSkeleton />;
  if (isError) return <ErrorDisplay error={error} />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Startup Applications</h1>
        <div className="text-sm text-gray-500">
          {data?.data?.length}{" "}
          {data?.data?.length === 1 ? "application" : "applications"}
        </div>
      </div>

      {data?.data?.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data?.data?.map((application) => (
            <ApplicationCard
              key={application._id}
              application={application}
              onClick={handleStartupClick}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const ApplicationCard = ({ application, onClick }) => {
  const [withdrawnApplication, { isLoading, isSuccess }] =
    useSkillerWithdrawApplicationMutation();

  useEffect(() => {
    if (isSuccess) {
      toast.success("Your start application withdrawn successfully");
    }
  });

  const handleSkillerWithdrawnApplication = (id: string) => {
    const data = {
      id: id,
    };
    withdrawnApplication(data);
  };

  return (
    <Card className="hover:shadow-lg transition-shadow h-full flex flex-col">
      <div className="relative flex-1">
        <div className="h-1 mb-6">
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
        <div className="flex px-4 mb-3 ">
          <Badge
            className={`${
              statusColors[application.status]
            } flex items-center gap-1 px-3 py-1 rounded-full`}
          >
            {statusIcons[application.status]}
            <span className="capitalize">{application.status}</span>
          </Badge>
        </div>

        <CardHeader
          className="pb-2 cursor-pointer"
          onClick={() => onClick(application.startup._id)}
        >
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

        <CardContent className="py-2">
          <div className="flex flex-wrap gap-2 mb-3">
            {application.startup.requiredSkills.slice(0, 4).map((skill, i) => (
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

        <div className="px-6 pb-4">
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full ${stageColors[application.startup.stage]}`}
              style={{
                width:
                  application.startup.stage === "idea"
                    ? "25%"
                    : application.startup.stage === "prototype"
                    ? "50%"
                    : application.startup.stage === "beta"
                    ? "75%"
                    : "100%",
              }}
            ></div>
          </div>
        </div>

        <CardFooter className="pt-0 px-6 pb-4 flex-col gap-4">
          <Button
            variant="outline"
            className="w-full flex items-center justify-between"
            onClick={() => onClick(application.startup._id)}
          >
            View details <ChevronRight className="w-4 h-4" />
          </Button>
          <Button
            className="w-full flex items-center justify-center cursor-pointer"
            onClick={() =>
              handleSkillerWithdrawnApplication(application.startup._id)
            }
          >
            {isLoading ? "Loading..." : "Withdrawn Application"}
          </Button>
        </CardFooter>
      </div>
    </Card>
  );
};

const ApplicationSkeleton = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
    {[...Array(6)].map((_, i) => (
      <Card key={i} className="h-full">
        <CardHeader className="space-y-4">
          <div className="flex justify-between">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-10 w-10 rounded-lg" />
          </div>
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>
          <div className="flex justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-4 w-20" />
          </div>
          <Skeleton className="h-2 w-full rounded-full" />
        </CardContent>
        <CardFooter>
          <Skeleton className="h-10 w-full rounded-md" />
        </CardFooter>
      </Card>
    ))}
  </div>
);

const EmptyState = () => (
  <div className="text-center py-12 border-2 border-dashed rounded-lg">
    <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
      <Clock className="w-10 h-10 text-gray-400" />
    </div>
    <h3 className="text-lg font-medium text-gray-900 mb-1">
      No applications yet
    </h3>
    <p className="text-gray-500 mb-4">You haven t applied to any startups</p>
    <Link href={"/skiller/startups"}>Browse Startups</Link>
  </div>
);

const ErrorDisplay = ({ error }) => (
  <div className="text-center py-12">
    <div className="mx-auto w-24 h-24 bg-red-100 rounded-full flex items-center justify-center mb-4">
      <AlertCircle className="w-10 h-10 text-red-500" />
    </div>
    <h3 className="text-lg font-medium text-gray-900 mb-1">
      Failed to load applications
    </h3>
    <p className="text-gray-500 mb-4">
      {error?.data?.message || "Please try again later"}
    </p>
    <Button variant="outline" onClick={() => window.location.reload()}>
      Retry
    </Button>
  </div>
);

export default page;
