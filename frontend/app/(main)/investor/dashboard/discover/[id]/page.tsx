"use client";

import React, { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import {
  BarChart,
  Clock,
  DollarSign,
  FileText,
  Globe,
  Lightbulb,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import PDFViewer from "@/components/PDFViewer/PDFViewer";
import {
  useGetInvestorStartupByIdQuery,
  useInvestorApplyToStartupMutation,
} from "@/store/features/investor/investorApi";
import toast from "react-hot-toast";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";
import { SerializedError } from "@reduxjs/toolkit";
import { FetchBaseQueryError } from "@reduxjs/toolkit/query";

const StartupIdeaDetails = ({ params }: { params: { id: string } }) => {
  const { data, isLoading, isError } = useGetInvestorStartupByIdQuery(
    params.id
  );
  const [investorApply, { isSuccess, isError: isError2, error }] =
    useInvestorApplyToStartupMutation();
  const [showPdf, setShowPdf] = useState(false);
  const startup = data?.data;

  useEffect(() => {
    if (isSuccess) {
      toast.success(
        "Your request to join the startup has been submitted successfully."
      );
    }
    if (isError2) {
      toast.error("Application is already submitted. Wait for team response");
    }
  });

  const handleViewPdf = () => {
    setShowPdf(true);
  };

  const submitInvestorApplyToStartup = () => {
    const data = {
      id: params?.id,
    };
    investorApply(data);
  };

  if (isError) return <div>Error loading startup details</div>;

  return (
    <RoleGuard allowedRoles={[ROLES.INVESTOR]}>
      <div className="flex-1 flex-col h-screen p-6">
        {showPdf && (
          <PDFViewer url={startup?.pitchDeckUrl} onClose={setShowPdf} />
        )}

        <div className="bg-primary-foreground rounded-lg px-6 py-8 mb-10">
          <h1 className="text-4xl font-semibold mb-2">Startup Ideas Details</h1>
        </div>

        {startup?.pitchDeckUrl && (
          <div className="flex justify-end gap-4">
            <Button
              onClick={submitInvestorApplyToStartup}
              className="gap-2 cursor-pointer"
            >
              <FileText className="h-4 w-4" />
              Show Interest
            </Button>

            <Button onClick={handleViewPdf} className="gap-2 cursor-pointer">
              <FileText className="h-4 w-4" />
              View Business Plan PDF
            </Button>
          </div>
        )}

        {isLoading ? (
          <div className="flex items-center justify-center pt-10">
            <div className=" spinner"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 py-10">
            <div className="lg:col-span-2 space-y-6">
              <div className="shadow-sm border p-6 rounded-lg">
                <div className="flex justify-between items-start">
                  <div>
                    <h1 className="text-2xl font-bold mb-1">
                      {startup?.title}
                    </h1>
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

              <div className="shadow-sm border p-6 rounded-lg">
                <h2 className="text-xl font-semibold mb-4">Key Metrics</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-secondary">
                      <DollarSign className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Funding Required
                      </p>
                      <p className="text-lg font-semibold">
                        {startup?.fundingRequired}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-secondary">
                      <BarChart className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Equity Offered
                      </p>
                      <p className="text-lg font-semibold">
                        {startup?.equityOffered}%
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-secondary">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Target Market
                      </p>
                      <p className="text-lg font-semibold">
                        {startup?.targetMarket}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-full bg-secondary">
                      <Lightbulb className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Industry</p>
                      <p className="text-lg font-semibold">
                        {startup?.industry}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-6">
              {/* Quick Details */}
              <div className="shadow-sm border p-6 rounded-lg space-y-4">
                <h2 className="text-xl font-semibold">Quick Details</h2>

                <div className="flex items-start gap-3">
                  <Globe className="h-5 w-5 mt-0.5 text-muted-foreground" />
                  <div>
                    <p className="text-sm text-muted-foreground">Website</p>
                    {startup?.website ? (
                      <a
                        href={startup.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-blue-600 hover:underline break-all"
                      >
                        {startup.website}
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
    </RoleGuard>
  );
};

export default StartupIdeaDetails;
function isFetchBaseQueryError(error: FetchBaseQueryError | SerializedError) {
  throw new Error("Function not implemented.");
}
