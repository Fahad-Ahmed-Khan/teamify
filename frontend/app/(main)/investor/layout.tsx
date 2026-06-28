"use client";
import DashboardNavbar from "@/components/Investor/DashboardNavbar";
import DashboardSidebar from "@/components/Investor/DashhboardSidebar";
import React, { ReactNode, useState } from "react";

interface InvestorDashboardLayout {
  children: ReactNode;
}

const InvestorDashboardLayout = ({ children }: InvestorDashboardLayout) => {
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

export default InvestorDashboardLayout;
