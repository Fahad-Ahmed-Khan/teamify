"use client";

import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { cn } from "@/lib/utils";

const WellComeBanner = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const [greeting, setGreeting] = useState(" ");
  const [timeOfDay, setTimeOfDay] = useState("");

  const fullName = user?.fullName;

  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours();
      if (hour < 12) {
        setTimeOfDay("morning");
        setGreeting("Good Morning");
      } else if (hour < 17) {
        setTimeOfDay("afternoon");
        setGreeting("Good Afternoon");
      } else if (hour < 20) {
        setTimeOfDay("evening");
        setGreeting("Good Evening");
      } else {
        setTimeOfDay("night");
        setGreeting("Good Night");
      }
    };

    updateGreeting();
    // Update greeting every minute in case component stays mounted
    const interval = setInterval(updateGreeting, 60000);
    return () => clearInterval(interval);
  });

  const getTimeBasedDecoration = () => {
    switch (timeOfDay) {
      case "morning":
        return "from-rose-200 to-amber-300";
      case "afternoon":
        return "from-sky-200 to-rose-300";
      case "evening":
        return "from-violet-200 to-violet-400";
      case "night":
        return "from-rose-200 to-indigo-300";
      default:
        return "from-gray-200 to-gray-400";
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mt-24">
      <div
        className={cn(
          "bg-gradient-to-r rounded-xl p-6 shadow-sm",
          getTimeBasedDecoration()
        )}
      >
        <div className="flex flex-col space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
            {greeting} {fullName ? ` , ${fullName.split(" ")[0]}` : ""}!
          </h1>

          <p className="text-lg text-gray-700">
            {timeOfDay === "morning" &&
              "Rise and shine! Ready to explore today's opportunities?"}
            {timeOfDay === "afternoon" &&
              "Hope you're having a productive day! What's next on your list?"}
            {timeOfDay === "evening" &&
              "Beautiful evening ahead! Time to reflect on your progress."}
            {timeOfDay === "night" &&
              "The night is still young! Any last tasks before resting?"}
          </p>

          <div className="flex items-center mt-2">
            <span className="inline-block w-3 h-3 rounded-full bg-amber-400 mr-2 animate-pulse"></span>
            <span className="text-sm font-medium text-gray-700">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
              })}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WellComeBanner;
