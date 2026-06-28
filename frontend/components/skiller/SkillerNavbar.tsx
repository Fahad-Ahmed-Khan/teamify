"use client";

import React, { useMemo } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/store/store";
import { usePathname, useRouter } from "next/navigation";
import { CiLogout, CiUser } from "react-icons/ci";
import axios from "axios";
import { userLogout } from "@/store/features/authFeature/authSlice";
import { useNotifications } from "@/context/NotificationContext";
import { IoMdNotifications } from "react-icons/io";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";

const NAV_LINKS = [
  { id: 1, label: "Startups", href: "/skiller/startups" },
  { id: 3, label: "My Applications", href: "/skiller/applications" },
  { id: 6, label: "Collaboration", href: "/skiller/collaboration" },
  { id: 5, label: "Contracts", href: "/skiller/contracts" },
];

const SkillerNavbar = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const pathName = usePathname();
  const user = useSelector((state: RootState) => state.auth.user);
  const { notifications, unreadCount, markAsRead } = useNotifications();

  const avatarInitials = useMemo(() => {
    if (!user?.fullName) return "";
    const [firstName, lastName] = user.fullName.split(" ");
    return `${firstName?.[0] || ""}${lastName?.[0] || ""}`.toUpperCase();
  }, [user?.fullName]);

  const handleLogout = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/auth/logout`,
        {
          withCredentials: true,
        }
      );
      if (response.status == 200) {
        dispatch(userLogout());
        router.push("/login");
      }
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleNotificationClick = (notification: any) => {
    markAsRead(notification._id);
    if (notification.link) {
      router.push(notification.link);
    }
  };

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b bg-white"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:py-5">
          {/* Logo/Brand */}
          <Link
            href="/"
            className="flex items-center hover:opacity-80 transition-opacity"
          >
            <span className="text-lg font-extrabold bg-gradient-to-r from-rose-500 to-rose-600 bg-clip-text text-transparent">
              Talent Bridge
            </span>
          </Link>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200",
                  pathName === item.href
                    ? "bg-rose-50 text-rose-600"
                    : "text-gray-700 hover:text-rose-600 hover:bg-rose-50"
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            {/* Notifications Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger className="relative">
                <IoMdNotifications size={26} className="cursor-pointer text-primary" />
                {unreadCount > 0 && (
                  <Badge className="absolute -top-2 -right-2 h-5 w-5 flex items-center justify-center p-0">
                    {unreadCount}
                  </Badge>
                )}
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-80 max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <DropdownMenuItem className="text-center text-gray-500">
                    No notifications
                  </DropdownMenuItem>
                ) : (
                  notifications.map((notification) => (
                    <DropdownMenuItem
                      key={notification._id}
                      className={`p-3 ${!notification.read ? 'bg-blue-50' : ''}`}
                      onClick={() => handleNotificationClick(notification)}
                    >
                      <div className="flex flex-col">
                        <span className="font-medium">{notification.message}</span>
                        <span className="text-xs text-gray-500">
                          {formatDistanceToNow(new Date(notification.timeStamp), { addSuffix: true })}
                        </span>
                      </div>
                    </DropdownMenuItem>
                  ))
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            {/* User Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Avatar className="cursor-pointer h-8 w-8">
                  <AvatarImage src={user?.profilePicture?.url} />
                  <AvatarFallback>{avatarInitials}</AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-48 py-2 px-4 rounded-md shadow-lg bg-background border border-border"
                align="end"
              >
                <DropdownMenuItem
                  onClick={() => router.push("/skiller/settings")}
                  className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-md cursor-pointer"
                >
                  <CiUser className="w-5 h-5 text-gray-600" />
                  <span className="text-sm">Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={handleLogout}
                  className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-md cursor-pointer"
                >
                  <CiLogout className="w-5 h-5 text-gray-600" />
                  <span className="text-sm">Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </header>
  );
};

export default SkillerNavbar;