"use client";

import AdminDashboardSidebar from "@/components/admin/DashboardSidebar";
import DashboardNavbar from "@/components/founder/DashboardNavbar";
import React, { ReactNode, useState } from "react";

interface AdminDashboardLayout {
  children: ReactNode;
}

const AdminDashboardLayout = ({ children }: AdminDashboardLayout) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      <AdminDashboardSidebar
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

export default AdminDashboardLayout;
