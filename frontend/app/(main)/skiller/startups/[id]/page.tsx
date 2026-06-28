"use client";

import { Badge } from "@/components/ui/badge";
import {
  useGetSkillerStartupByIdQuery,
  useSkillerApplyToStartupMutation,
} from "@/store/features/skiller/startupApi";
import React, { use, useEffect, useState } from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Clock, FileText, Globe } from "lucide-react";
import PDFViewer from "@/components/PDFViewer/PDFViewer";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { VscGitStashApply } from "react-icons/vsc";
import toast from "react-hot-toast";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query/react";
import { BsPatchCheckFill } from "react-icons/bs";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

const page = ({ params }: { params: Promise<{ id: string }> }) => {
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { id } = use(params);

  if (id === "undefined") {
    return (
      <div className="h-screen flex items-center justify-center">
        Error: Startup not found
      </div>
    );
  }

  return (
    <RoleGuard allowedRoles={[ROLES.SKILLER]}>
      <div>
        <StartupDetails id={id} />
      </div>
    </RoleGuard>
  );
};

const StartupDetails = ({ id }: { id: string }) => {
  const { data, isLoading } = useGetSkillerStartupByIdQuery(id);
  const [
    skillerApplyToStartup,
    { isLoading: isStartupJoinLoading, isSuccess, isError, error },
  ] = useSkillerApplyToStartupMutation();

  const [showPdf, setShowPdf] = useState(false);
  const startup = data?.data;

  const handleViewPdf = () => {
    setShowPdf(true);
  };

  useEffect(() => {
    if (isSuccess) {
      toast.success(
        "Your request to join the startup has been submitted successfully."
      );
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

  const submitSkillerApplyToStartup = () => {
    const data = {
      id: id,
    };
    skillerApplyToStartup(data);
  };

  if (!isLoading && !startup) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-xl text-red-500">Startup not found.</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
      {showPdf && (
        <PDFViewer url={startup?.pitchDeckUrl} onClose={setShowPdf} />
      )}
      <div className="py-6">
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/skiller/startups">Startups</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>{startup?.title}</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        {startup?.pitchDeckUrl && (
          <div className="flex justify-end gap-4">
            <Button
              onClick={() => submitSkillerApplyToStartup()}
              className="gap-2"
            >
              <VscGitStashApply className="h-4 w-4" />
              {isStartupJoinLoading ? "Loading..." : "Apply to Join"}
            </Button>
            <Button onClick={handleViewPdf} className="gap-2">
              <FileText className="h-4 w-4" />
              View Business Plan PDF
            </Button>
          </div>
        )}
      </div>
      {isLoading ? (
        <div className=""></div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="shadow-sm border p-6 rounded-lg">
              <div className="flex justify-between items-start">
                <div>
                  <h1 className="text-2xl font-bold mb-1">{startup?.title}</h1>
                  <p className="text-lg text-muted-foreground">
                    {startup?.tagline}
                  </p>
                </div>
                <Badge variant="outline" className="text-sm">
                  {startup?.stage}
                </Badge>
              </div>
            </div>

            <div className="shadow-sm border p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Project Overview</h2>
              <p className="text-muted-foreground whitespace-pre-line">
                {startup?.description}
              </p>
            </div>

            {/* Competitive Advantage */}
            <div className="shadow-sm border p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">
                Competitive Advantage
              </h2>
              <p className="text-muted-foreground">
                {startup?.competitiveAdvantage}
              </p>
            </div>

            {/* Collaboration Terms */}
            <div className="shadow-sm border p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">
                Collaboration Terms
              </h2>
              <p className="text-muted-foreground">
                {startup?.collaborationTerms}
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="border rounded-xl p-6 space-y-4">
              <h3 className="text-xl font-semibold">Founder</h3>
              <div className="flex items-center gap-4">
                <Avatar>
                  <AvatarImage src="" />
                  <AvatarFallback className="bg-blue-100 text-blue-600">
                    {startup?.founder.founderName
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-medium">{startup?.founder.founderName}</p>
                  <p className="text-sm text-muted-foreground">Founder & CEO</p>
                </div>
                {startup?.founder?.isVerified && (
                  <BsPatchCheckFill className="text-green-400" size={20} />
                )}
              </div>
              <Separator className="my-4" />
            </div>

            {/* Quick Details */}
            <div className="shadow-sm border p-6 rounded-lg space-y-4">
              <h2 className="text-xl font-semibold">Quick Details</h2>

              <div className="flex items-start gap-3">
                <Globe className="h-5 w-5 mt-0.5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Website</p>
                  {startup?.website ? (
                    <a
                      href={startup?.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-blue-600 hover:underline break-all"
                    >
                      {startup?.website}
                    </a>
                  ) : (
                    <p className="font-medium">Not available</p>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 mt-0.5 text-muted-foreground" />
                <div>
                  <p className="text-sm text-muted-foreground">Timeline</p>
                  <p className="font-medium">{startup?.timeline}</p>
                </div>
              </div>
            </div>

            {/* Required Skills */}
            <div className="shadow-sm border p-6 rounded-lg">
              <h2 className="text-xl font-semibold mb-4">Required Skills</h2>
              <div className="flex flex-wrap gap-2">
                {startup?.requiredSkills?.map(
                  (skill: string, index: number) => (
                    <Badge key={index} variant="secondary">
                      {skill}
                    </Badge>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default page;
