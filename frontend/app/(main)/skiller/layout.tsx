import SkillerNavbar from "@/components/skiller/SkillerNavbar";
import React from "react";

interface layoutProps {
  children: React.ReactNode;
}

const layout = ({ children }: layoutProps) => {
  return (
    <div className="flex h-screen">
      <SkillerNavbar />

      <main className="flex-1 ">{children}</main>
    </div>
  );
};

export default layout;
