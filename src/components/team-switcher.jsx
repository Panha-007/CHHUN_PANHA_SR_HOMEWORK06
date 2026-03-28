"use client"

import * as React from "react"

import {
  DropdownMenu,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import Link from "next/link"


export function TeamSwitcher({
  teams
}) {
  const [activeTeam, setActiveTeam] = React.useState(teams[0])

  if (!activeTeam) {
    return null
  }

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <SidebarMenuButton
              asChild
              size="lg"
              className="data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground ">
              <Link href="/">
                <div
                  className="bg-blue-400 py-4 px-4 rounded-full text-white">
                  {activeTeam.logo}
                </div>
                <div className="grid flex-1 text-left text-sm leading-tight">
                  <span>
                    
                  <span className="text-lg font-bold text-blue-400">{activeTeam.name.split(" ")[0]}</span>
                  {" "}
                  <span className="text-lg font-bold text-green-400">{activeTeam.name.split(" ")[1]}</span>
                  </span>
                  <span className="font-bold text-gray-400">{activeTeam.plan}</span>
                </div>
              </Link>
            </SidebarMenuButton>
          </DropdownMenuTrigger>
        </DropdownMenu>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}
