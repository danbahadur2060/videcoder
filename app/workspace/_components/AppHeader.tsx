import { SidebarTrigger } from "@/components/ui/sidebar";
import { UserButton } from "@clerk/nextjs";
import React from "react";

const AppHeader = () => {
  return (
    <div className="w-full sticky top-0 z-50 flex justify-between items-center shadow-sm px-5 py-3">
      <SidebarTrigger className="cursor-pointer" />
      <UserButton />
    </div>
  );
};

export default AppHeader;
