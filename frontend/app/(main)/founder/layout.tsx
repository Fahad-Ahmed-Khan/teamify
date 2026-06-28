"use client";

import DashboardNavbar from "@/components/founder/DashboardNavbar";
import DashboardSidebar from "@/components/founder/DashboardSidebar";
import React, { ReactNode, useState } from "react";

interface FounderDashboardLayout {
  children: ReactNode;
}

const FounderDashboardLayout = ({ children }: FounderDashboardLayout) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <DashboardSidebar
        open={isSidebarCollapsed}
        setOpen={setIsSidebarCollapsed}
      />
      <div
        className={`transition-all duration-1000 flex flex-col flex-1 h-full`}
      >
        <DashboardNavbar />
        <main className="flex-1 max-h-screen overflow-auto">{children}</main>
      </div>
    </div>
  );
};

export default FounderDashboardLayout;
