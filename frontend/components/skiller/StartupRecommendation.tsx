"use client";

import React, { useState } from "react";
import { useGetSkillerStartupsQuery } from "@/store/features/skiller/startupApi";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { industries } from "@/data/industries";
import { stages } from "@/data/stages";
import { useDebounce } from "@/hooks/useDebounce";
import { useRouter } from "next/navigation";
import { Label } from "../ui/label";
import { Button } from "../ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "../ui/input";
import { BsPatchCheckFill } from "react-icons/bs";

const StartupRecommendation = () => {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedStage, setSelectedStage] = useState("");
  const debounceSearchValue = useDebounce({
    value: searchTerm,
    delay: 500,
  });
  const { data, isLoading } = useGetSkillerStartupsQuery({
    searchTerm: debounceSearchValue,
    industry: selectedIndustry,
    stage: selectedStage,
  });

  const ideaClickHandle = (id: string) => {
    router.push(`startups/${id}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="p-6 bg-white rounded-lg shadow-sm border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="space-y-2 w-full">
            <Label htmlFor="search">Search</Label>
            <Input
              id="search"
              placeholder="Search ideas..."
              className="py-2"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label>Industry</Label>
            <Select
              onValueChange={setSelectedIndustry}
              value={selectedIndustry}
            >
              <SelectTrigger>
                <SelectValue placeholder="All Industries" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Industries</SelectItem>
                {industries.map((industry, index) => (
                  <SelectItem key={index} value={industry.value}>
                    {industry.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Stage</Label>
            <Select onValueChange={setSelectedStage} value={selectedStage}>
              <SelectTrigger>
                <SelectValue placeholder="All Stages" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Stages</SelectItem>
                {stages.map((stage, index) => (
                  <SelectItem key={index} value={stage.value}>
                    {stage.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="opacity-0">Reset</Label>
            <Button
              className="w-full"
              onClick={() => {
                setSearchTerm("");
                setSelectedIndustry("");
                setSelectedStage("");
              }}
            >
              Reset Filters
            </Button>
          </div>
        </div>
      </div>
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
                  <CardFooter className="p-6 pt-0 flex justify-between items-center border-t">
                    <div className="flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center">
                        <span className="text-xs font-medium text-blue-600">
                          {idea?.founder.founderName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </span>
                      </div>
                      <span className="text-sm text-gray-600">
                        {idea.founder.founderName}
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
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default StartupRecommendation;
