"use client";

import React from "react";
import ProfileSetting from "@/components/Settings/Profile/ProfileSetting";
import ChangePassword from "@/components/Settings/Security/ChangePassword";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";

const page = () => {
  return (
    <RoleGuard allowedRoles={[ROLES.FOUNDER]}>
      <div className="flex-1 h-full rounded-lg border-b p-6 shadow-sm overflow-auto">
        <Tabs defaultValue="team" className="w-full">
          <TabsList className="w-full bg-background border-b rounded-none py-3">
            <TabsTrigger
              value="profile"
              className="[&[data-state=active]]:border-b-1 border-b py-4 rounded-none [&[data-state=active]]:border-primary transition-all duration-600"
            >
              Profile
            </TabsTrigger>
            <TabsTrigger
              value="security"
              className="[&[data-state=active]]:border-b-1 border-b py-4 rounded-none [&[data-state=active]]:border-primary transition-all duration-600"
            >
              Security
            </TabsTrigger>
          </TabsList>
          <TabsContent value="profile">
            <div className="pt-6">
              <ProfileSetting />
            </div>
          </TabsContent>
          <TabsContent value="security">
            <div className="pt-6">
              <ChangePassword />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </RoleGuard>
  );
};

export default page;
