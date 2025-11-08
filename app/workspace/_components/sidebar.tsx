"use client";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { UserDetailsContext } from "@/context/UserDetailsContext";
import { UserButton } from "@clerk/nextjs";
import { Plus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useContext, useState } from "react";

export function AppSidebar() {
  const [projectList, setProjectList] = useState([]);
  const { UserDetails, setUserDetails } = useContext(UserDetailsContext);
  console.log(UserDetails);

  return (
    <Sidebar>
      <SidebarHeader className="p-5">
        <div className="flex items-center gap-1">
          <Image src={"/small-logo.svg"} alt="Logo" width={35} height={35} />
          <h2 className="font-bold text-xl">Vide Coder</h2>
        </div>
        <Link href="/workspace">
          <Button className="w-full" variant={"default"}>
            <Plus />
            Add New Project
          </Button>
        </Link>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Project</SidebarGroupLabel>
          {projectList.length == 0 && (
            <h2 className="text-sm px-2 text-gray-500">No Project Found</h2>
          )}
        </SidebarGroup>
        <SidebarGroup />
      </SidebarContent>
      <SidebarFooter>
        <div className="p-3 border rounded-xl space-y-3 bg-secondary">
          <h2 className="flex justify-between items-center">
            Remaining Credits <span className="font-bold">4</span>
          </h2>
          <Progress value={33} />
          <Button className="w-full">Upgrade to Unlimited</Button>
        </div>
        <div className="flex items-center mt-5">
          <UserButton />
          <Button variant={"ghost"}>Settings</Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
