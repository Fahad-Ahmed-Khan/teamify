"use client";

import React from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import TeamSection from "@/components/Collaborations/founder/TeamSection";
import Announcements from "@/components/Collaborations/founder/Announcements";
import Tasks from "@/components/Collaborations/founder/Tasks";
import CollaborationChat from "@/components/Collaborations/founder/CollaborationChat";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

const CollaborationPage = ({ params }: { params: { id: string } }) => {
  return (
    <RoleGuard allowedRoles={[ROLES.FOUNDER]}>
      <div className="flex-1 flex-col h-screen p-6">
        <div className="bg-primary-foreground rounded-lg px-6 py-4 mb-10">
          <h1 className="text-3xl font-semibold mb-2">Collaboration Hub</h1>
        </div>

        <Tabs defaultValue="chat" className="w-full">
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
            <CollaborationChat id={params.id} />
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
