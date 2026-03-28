"use client"

import * as React from "react"

import { NavMain } from "@/components/nav-main"
import { TeamSwitcher } from "@/components/team-switcher"
import {
  Sidebar,
  SidebarContent,
 
  SidebarHeader,
 
} from "@/components/ui/sidebar"
import { GalleryVerticalEndIcon, Users ,
   BookOpenIcon, Settings ,LayoutDashboard}
    from "lucide-react"

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  teams: [
    {
     
      name: "HRD SHOP",
      logo: (
        <GalleryVerticalEndIcon />
      ),
      plan: "ADMIN V2.0",
    },

  ],
  navMain: [
    {
      title: "Product",
      url: "/product",
      icon: (
        <LayoutDashboard />
      ),
      isActive: true,

    },
    {
      title: "Customers",
      url: "/customer",
      icon: (
        <Users  />
      ),
     
    },
    {
      title: "Categories",
      url: "/category",
      icon: (
        <BookOpenIcon />
      ),
     
    },
    {
      title: "Settings",
      url: "#",
      icon: (
        <Settings  />
      ),
     
    },
  ]
 
}

export function AppSidebar({
  ...props
}) {
  return (
    <Sidebar collapsible="icon" {...props}  className="h-screen bg-gray-200 shadow-lg">
      <SidebarHeader>
        <TeamSwitcher teams={data.teams} />
      </SidebarHeader>
      <SidebarContent >
        <NavMain items={data.navMain} />
      </SidebarContent>
    </Sidebar>
  );
}
