"use client";

import React, { useState } from "react";

import { Card, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { industries } from "@/data/industries";
import { stages } from "@/data/stages";
import { useDebounce } from "@/hooks/useDebounce";
import { useGetInvestorStartupsQuery } from "@/store/features/investor/investorApi";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

const ViewDiscoverStartups = () => {
  const router = useRouter();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedStage, setSelectedStage] = useState("");
  const debounceSearchValue = useDebounce({
    value: searchTerm,
    delay: 500,
  });

  const { data, isLoading } = useGetInvestorStartupsQuery({
    searchTerm: debounceSearchValue,
    industry: selectedIndustry,
    stage: selectedStage,
  });

  const ideaClickHandle = (id: string) => {
    console.log(id);
    router.push(`discover/${id}`);
  };

  return (
    <RoleGuard allowedRoles={[ROLES.INVESTOR]}>
      <div className="flex-1 flex-col h-screen p-6">
        <div className="bg-primary-foreground px-6 py-8 rounded-lg">
          <h1 className="text-lg font-semibold mb-2">
            List of all verified startup ideas
          </h1>
        </div>

        <div className="mt-4 p-6 bg-white rounded-lg shadow-sm border">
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
                variant="outline"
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
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-6 px-1">
              {data?.data.map((idea, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-shadow cursor-pointer"
                >
                  <CardHeader
                    onClick={() => ideaClickHandle(idea._id)}
                    className="flex flex-row items-start gap-4"
                  >
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold">{idea.title}</h3>
                      <p className="text-sm text-gray-600">{idea.tagline}</p>
                      <div className="flex gap-2 mt-2">
                        <Badge variant="outline">{idea.industry}</Badge>
                        <Badge variant="secondary">{idea.stage}</Badge>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </RoleGuard>
  );
};

export default ViewDiscoverStartups;
