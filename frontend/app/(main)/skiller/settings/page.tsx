"use client";

import { RoleGuard } from "@/components/RoleGuard/RoleGaurd";
import { ROLES } from "@/constant/role";
import { Bell, CreditCard, Lock, Settings, User } from "lucide-react";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <RoleGuard allowedRoles={[ROLES.SKILLER]}>
      <div className="flex-1 flex flex-col h-full items-center justify-center p-8 text-centen ">
        {" "}
        {/* Welcome Message */}
        <h1 className="text-3xl font-bold mb-4">Account Settings</h1>
        <p className="text-lg text-gray-600 mb-8 max-w-md text-center">
          Manage your account information, security settings, and preferences.
          Select an option from the sidebar to get started.
        </p>
        <div className="md:hidden grid grid-cols-2 gap-4 w-full max-w-sm">
          <Link
            href="/settings/account"
            className="border rounded-lg p-4 flex flex-col items-center hover:bg-gray-50 transition-colors"
          >
            <User className="h-6 w-6 mb-2 text-rose-500" />
            <span>Profile</span>
          </Link>
          <Link
            href="/settings/security"
            className="border rounded-lg p-4 flex flex-col items-center hover:bg-gray-50 transition-colors"
          >
            <Lock className="h-6 w-6 mb-2 text-blue-500" />
            <span>Security</span>
          </Link>
          <Link
            href="/settings/notifications"
            className="border rounded-lg p-4 flex flex-col items-center hover:bg-gray-50 transition-colors"
          >
            <Bell className="h-6 w-6 mb-2 text-yellow-500" />
            <span>Notifications</span>
          </Link>
          <Link
            href="/settings/billing"
            className="border rounded-lg p-4 flex flex-col items-center hover:bg-gray-50 transition-colors"
          >
            <CreditCard className="h-6 w-6 mb-2 text-green-500" />
            <span>Billing</span>
          </Link>
        </div>
        <p className="hidden md:block text-gray-500 mt-8">
          <Settings className="inline mr-2 h-4 w-4" />
          Select a category from the sidebar to manage your settings
        </p>
      </div>
    </RoleGuard>
  );
};

export default page;
