"use client";

import React from "react";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { useGetJoinedStartupsForSkillerQuery } from "@/store/features/skiller/startupApi";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BsPatchCheckFill } from "react-icons/bs";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

const page = () => {
  return (
   <RoleGuard allowedRoles={[ROLES.SKILLER]}>
     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-20">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Your Collaboration Hub</h1>
        <div className="text-sm text-gray-500"></div>
      </div>
      <JoinedStartups />
    </div>
   </RoleGuard>
  );
};

const JoinedStartups = () => {
  const router = useRouter();
  const { data, isLoading } = useGetJoinedStartupsForSkillerQuery();

  const ideaClickHandle = (id: string) => {
    router.push(`startups/${id}`);
  };

  const handleCollaborationClick = (id: string)  => {
    router.push(`collaboration/${id}`);
  }

  return (
    <div className="mt-4">
      {isLoading ? (
        <div className="flex items-center justify-center h-full py-6 px-4">
          <div className="spinner"></div>
        </div>
      ) : (
        <div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6 px-1">
            {data?.data.map((idea, index) => (
              <Card
                key={index}
                className=" hover:shadow-lg transition-shadow border shadow-sm rounded-xl overflow-hidden"
              >
                <div className="relative">
                  <div className="absolute top-4 left-4 z-10">
                    <Badge
                      variant="secondary"
                      className="bg-primary backdrop-blur-sm text-slate-50 leading-normal space-x-0.5"
                    >
                      {idea.industry}
                    </Badge>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-100">
                    <div
                      className={`h-full ${
                        idea.stage === "prototype"
                          ? "bg-blue-500 w-1/3"
                          : idea.stage === "beta"
                          ? "bg-purple-500 w-2/3"
                          : "bg-green-500 w-full"
                      }`}
                    ></div>
                  </div>
                </div>

                <CardHeader
                  onClick={() => ideaClickHandle(idea.id)}
                  className="p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900">
                          {idea.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {idea.tagline}
                        </p>
                      </div>
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
                        <span className="text-xl font-bold text-blue-600">
                          {idea.title.charAt(0)}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {idea.requiredSkills.slice(0, 3).map((skill, i) => (
                        <Badge
                          key={i}
                          variant="outline"
                          className="px-3 py-1 text-xs bg-gray-50 border-gray-200"
                        >
                          {skill}
                        </Badge>
                      ))}
                      {idea.requiredSkills.length > 3 && (
                        <Badge
                          variant="outline"
                          className="px-3 py-1 text-xs bg-gray-50 border-gray-200"
                        >
                          +{idea.requiredSkills.length - 3}
                        </Badge>
                      )}
                    </div>
                    <div className="pt-2">
                      <Badge
                        variant="outline"
                        className="text-green-600 border-green-300 px-3 py-1 font-medium text-sm"
                      >
                        You’re a {Math.round(idea.matchScore * 100)}% match!
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardFooter className="p-6 pt-0 flex-col gap-4 border-t">
                  <div className="w-full flex justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-xs font-medium text-blue-600">
                          {idea?.founder?.fullName
                            .split(" ")
                            .map((n: unknown[]) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <span className="text-sm text-gray-600">
                        {idea.founder?.fullName}
                      </span>
                      {idea.founder.isVerified && (
                        <BsPatchCheckFill
                          className="text-green-400"
                          size={20}
                        />
                      )}
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="text-primary border-primary hover:bg-primary hover:text-slate-50 cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        ideaClickHandle(idea._id);
                      }}
                    >
                      View Details
                    </Button>
                  </div>
                  <Button
                      size="sm"
                      className="w-full mt-2"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCollaborationClick(idea._id);
                      }}
                    >
                      jump to collaboration
                    </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default page;
