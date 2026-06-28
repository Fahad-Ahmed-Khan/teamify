"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Announcements from "@/components/Collaborations/skiller/Announcements";
import TeamSection from "@/components/Collaborations/skiller/TeamsSection";
import Tasks from "@/components/Collaborations/skiller/Tasks";
import Chat from "@/components/Collaborations/skiller/Chat";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

const CollaborationPage = ({ params }: { params: { id: string } }) => {
  return (
    <RoleGuard allowedRoles={[ROLES.SKILLER]}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-2 mt-20">
        <Tabs
          defaultValue="chat"
          orientation="vertical"
          className="w-full h-full"
        >
          <TabsList className="w-full bg-background border-b rounded-none py-3">
            <TabsTrigger
              value="chat"
              className="[&[data-state=active]]:border-b-1 border-b py-4 rounded-none [&[data-state=active]]:border-primary transition-all duration-600"
            >
              💬 Chat
            </TabsTrigger>
            <TabsTrigger
              value="team"
              className="[&[data-state=active]]:border-b-1 border-b py-4 rounded-none [&[data-state=active]]:border-primary transition-all duration-600"
            >
              👥 Team
            </TabsTrigger>
            <TabsTrigger
              value="announcements"
              className="[&[data-state=active]]:border-b-1 border-b py-4 rounded-none [&[data-state=active]]:border-primary transition-all duration-600"
            >
              🧾 Announcements
            </TabsTrigger>
            <TabsTrigger
              value="tasks"
              className="[&[data-state=active]]:border-b-1 border-b py-4 rounded-none [&[data-state=active]]:border-primary transition-all duration-600"
            >
              📋 Tasks
            </TabsTrigger>
          </TabsList>
          <TabsContent value="chat">
            <Chat id={params.id} />
          </TabsContent>
          <TabsContent value="team">
            <TeamSection id={params.id} />
          </TabsContent>
          <TabsContent value="announcements">
            <Announcements id={params.id} />
          </TabsContent>
          <TabsContent value="tasks">
            <Tasks id={params.id} />
          </TabsContent>
        </Tabs>
      </div>
    </RoleGuard>
  );
};

export default CollaborationPage;
