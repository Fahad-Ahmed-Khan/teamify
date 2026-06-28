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
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import {
  useDeleteStartupIdeaMutation,
  useGetAllMyStartupsQuery,
} from "@/store/features/startup/startupApi";
import { Card, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { industries } from "@/data/industries";
import { stages } from "@/data/stages";
import { useDebounce } from "@/hooks/useDebounce";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

const ViewStartupsIdeas = () => {
  const router = useRouter();
  const [deleteIdea, { isLoading: isDeleting }] =
    useDeleteStartupIdeaMutation();
  const [showDialogBox, setShowDialogBox] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");
  const [selectedStage, setSelectedStage] = useState("");
  const debounceSearchValue = useDebounce({
    value: searchTerm,
    delay: 500,
  });

  const { data, isLoading, refetch } = useGetAllMyStartupsQuery({
    searchTerm: debounceSearchValue,
    industry: selectedIndustry,
    stage: selectedStage,
  });

  const ideaClickHandle = (id: string) => {
    router.push(`views/${id}`);
  };

  const handleIdeaDelete = (id: string) => {
    setShowDialogBox(true);
    setSelectedIdea(id);
  };

  const handleConfirmDelete = () => {
    if (selectedIdea) {
      deleteIdea(selectedIdea);
    }
  };

  const handleCollaboration = (id: string) => {
    router.push(`/founder/dashboard/startups/views/${id}/collaboration`);
  };

  useEffect(() => {
    if (isDeleting) {
      toast.success("Startup Idea is deleted successfully");
      setShowDialogBox(false);
      setSelectedIdea("");
      refetch();
    }
  }, [isDeleting, refetch]);

  return (
    <RoleGuard allowedRoles={[ROLES.FOUNDER]}>
      <div className="flex-1 flex-col h-screen p-6">
        <div className="bg-primary-foreground px-6 py-8 rounded-lg">
          <h1 className="text-lg font-semibold mb-2">List of startup ideas</h1>
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/founder/dashboard">
                  Dashboard
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink href="/startups">Startups</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>views</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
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
                    onClick={() => ideaClickHandle(idea.id)}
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
                  <CardFooter className="flex justify-between">
                    <Button
                      disabled={isDeleting}
                      variant="outline"
                      onClick={() => handleIdeaDelete(idea.id)}
                    >
                      Delete
                    </Button>
                    <Button
                      disabled={isDeleting}
                      onClick={() => handleCollaboration(idea.id)}
                    >
                      View Collaboration
                    </Button>
                    {/* <Button>Edit</Button> */}
                  </CardFooter>
                </Card>
              ))}
            </div>
          )}
        </div>

        <AlertDialog open={showDialogBox}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this startup idea?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently remove:
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li>The idea and all its details</li>
                  <li>Any associated documents or attachments</li>
                  <li>Collaborator access and comments</li>
                </ul>
                <p className="mt-3 font-medium text-amber-600">
                  This cannot be undone - consider archiving instead if you
                  might need this later.
                </p>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel onClick={() => setShowDialogBox(false)}>
                Keep Idea
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={() => handleConfirmDelete()}
                className="bg-red-600 hover:bg-red-700"
              >
                Delete Permanently
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </RoleGuard>
  );
};

export default ViewStartupsIdeas;
