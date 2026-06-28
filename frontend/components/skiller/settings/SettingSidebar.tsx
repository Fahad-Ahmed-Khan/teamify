"use client";

import React from "react";

import { User, Lock } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { MdGppGood } from "react-icons/md";

const menuItems = [
  {
    name: "profile",
    href: "/skiller/settings/profile",
    icon: <User className="h-4 w-4" />,
  },
  {
    name: "Security",
    href: "/skiller/settings/security",
    icon: <Lock className="h-4 w-4" />,
  },
  {
    name: "Verification",
    href: "/skiller/settings/verification",
    icon: <MdGppGood className="h-4 w-4" />,
  },
];

const SettingSidebar = () => {
  const pathname = usePathname();

  return (
    <div className="space-y-1 h-full w-66 border-r p-6 overflow-y-auto">
      <div className="mb-6 px-2">
        <h2 className="text-lg font-bold">Settings</h2>
      </div>
      <nav className="space-y-4">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
              pathname === item.href
                ? "bg-primary text-primary-foreground"
                : "text-gray-600 hover:bg-primary hover:text-primary-foreground"
            )}
          >
            {item.icon}
            {item.name}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default SettingSidebar;
