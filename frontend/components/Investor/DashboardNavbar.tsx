"use client";

import React, { useEffect, useState } from "react";
import { IoMdNotifications } from "react-icons/io";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { CiLogout } from "react-icons/ci";
import { useRouter } from "next/navigation";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { useNotifications } from "@/context/NotificationContext";
import { Badge } from "../ui/badge";
import { formatDistanceToNow } from "date-fns";
import { userLogout } from "@/store/features/authFeature/authSlice";

const DashboardNavbar = () => {
  const dispatch = useDispatch();
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);
  const [avatarName, setAvatarName] = useState("");
  const { notifications, unreadCount, markAsRead } = useNotifications();

  useEffect(() => {
    if (user?.fullName) {
      const name = user.fullName.split(" ");
      if (name.length === 1) {
        const temp = name[0].slice(0, 2);
        setAvatarName(temp.toUpperCase());
      } else if (name.length > 1) {
        const temp = (name[0][0] + name[1][0]).slice(0, 2);
        setAvatarName(temp.toUpperCase());
      }
    }
  }, [user?.fullName]);

  const logout = async () => {
    console.log(process.env.NEXT_PUBLIC_API_URL + "/auth/logout");
    const response = await axios.get(
      process.env.NEXT_PUBLIC_API_URL + "/auth/logout",
      {
        withCredentials: true,
      }
    );
    if (response.status === 200) {
      dispatch(userLogout());
      router.replace("/login");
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
    <div className="h-16 px-6 py-2 flex items-center justify-between bg-background/80">
      <div></div>
      <div className="flex items-center gap-5 ">
        <DropdownMenu>
          <DropdownMenuTrigger className="relative">
            <IoMdNotifications
              size={26}
              className="cursor-pointer text-primary"
            />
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
                  className={`p-3 ${!notification.read ? "bg-blue-50" : ""}`}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <div className="flex flex-col">
                    <span className="font-medium">{notification.message}</span>
                    <span className="text-xs text-gray-500">
                      {formatDistanceToNow(new Date(notification.timeStamp), {
                        addSuffix: true,
                      })}
                    </span>
                  </div>
                </DropdownMenuItem>
              ))
            )}
          </DropdownMenuContent>
        </DropdownMenu>
        <div className="">
          <DropdownMenu>
            <DropdownMenuTrigger>
              <Avatar className="cursor-pointer h-8 w-8">
                <AvatarImage src={user?.profilePicture?.url} />
                <AvatarFallback>{avatarName}</AvatarFallback>
              </Avatar>
            </DropdownMenuTrigger>
            <div className="mx-6">
              <DropdownMenuContent
                className="w-48 py-2 px-4 right-0 mt-2 rounded-md shadow-lg bg-background border border-border"
                align="end"
              >
                <DropdownMenuItem
                  onClick={logout}
                  className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded-md cursor-pointer"
                >
                  <CiLogout className="w-5 h-5 text-gray-600" />
                  <span className="text-sm">Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </div>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
};

export default DashboardNavbar;
