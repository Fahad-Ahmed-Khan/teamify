"use client";

import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import StartupRecommendation from "@/components/skiller/StartupRecommendation";
import WellComeBanner from "@/components/skiller/WellComeBanner";
import { ROLES } from "@/constant/role";
import React from "react";

const page = () => {
  return (
    <RoleGuard allowedRoles={[ROLES.SKILLER]}> 
      <div>
        <WellComeBanner />
        <StartupRecommendation />
      </div>
    </RoleGuard>
  );
};

export default page;
