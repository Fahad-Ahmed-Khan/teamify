"use client";

import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";
import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Tasks from "@/components/TeamInsights/Tasks";
import Performances from "@/components/TeamInsights/Performances";
import Timeline from "@/components/TeamInsights/Timeline";

const page = () => {
  return (
    <RoleGuard allowedRoles={[ROLES.FOUNDER]}>
      <div>
        <TeamInsight />
      </div>
    </RoleGuard>
  );
};

const TeamInsight = () => {
  return (
    <div className="flex-1 flex-col p-6 space-y-6">
      <div className="bg-primary-foreground px-6 py-8 rounded-lg">
        <h1 className="text-lg font-semibold mb-2">Team Insight</h1>
        <p className="text-gray-600">Team Insight all your startups&apos;</p>
      </div>
      <Tabs defaultValue="tasks" className="w-full">
        <TabsList className="w-full bg-background border-b rounded-none py-3">
          <TabsTrigger
            value="tasks"
            className="[&[data-state=active]]:border-b-1 border-b py-4 rounded-none [&[data-state=active]]:border-primary transition-all duration-600"
          >
            Tasks
          </TabsTrigger>
          <TabsTrigger
            value="timeline"
            className="[&[data-state=active]]:border-b-1 border-b py-4 rounded-none [&[data-state=active]]:border-primary transition-all duration-600"
          >
            Timeline
          </TabsTrigger>
          <TabsTrigger
            value="performace"
            className="[&[data-state=active]]:border-b-1 border-b py-4 rounded-none [&[data-state=active]]:border-primary transition-all duration-600"
          >
            Teams Performance
          </TabsTrigger>
        </TabsList>
        <TabsContent value="tasks">
          <Tasks />
        </TabsContent>
        <TabsContent value="timeline">
          <Timeline />
        </TabsContent>
        <TabsContent value="performace">
          <Performances />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default page;
