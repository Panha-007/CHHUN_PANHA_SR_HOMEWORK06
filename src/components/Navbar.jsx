"use client";

import Image from "next/image";
import { CreditCard , Bell , ShoppingCart, User, Settings } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "./ui/button";


export default function Navbar() {
  return (
    <nav className="bg-gray-100 shadow-sm px-4 py-2 flex justify-end items-center ">
      <div className="flex items-center space-x-4 mr-20">
        <Button className="p-2 hover:bg-gray-200 rounded-full relative">
          <Bell className="size-6" />
          <span className="absolute top-0 right-0 mt-0.5 mr-2 h-2 w-2 rounded-full bg-blue-500" />
        </Button>
        <Button className="p-2 hover:bg-gray-200 rounded-full relative ">
          <ShoppingCart className="size-6" />
          <span className="absolute -top-1 -right-1 bg-blue-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">3</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <div className="flex items-center gap-2 cursor-pointer rounded-full p-2 hover:bg-gray-200">
              <Image
                src="/m5.png"
                alt="Admin Avatar"
                width={32}
                height={32}
                className="rounded-full"
              />
              <div className="text-left">
                <p className="text-sm font-semibold">Admin User</p>
                <p className="text-xs text-gray-500">admin@hrdshop.com</p>
              </div>
            </div>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 p-2 bg-gray-50 shadow-lg ">
            <div className="px-3 py-2 rounded-lg bg-gray-50">
              <p className="text-sm font-semibold">Admin User</p>
              <p className="text-xs text-gray-500">admin@hrdshop.com</p>
            </div>
            <hr className="text-gray-400"/>
            <DropdownMenuSeparator className="my-2" />
            <DropdownMenuItem className="flex items-center gap-2 hover:bg-gray-200">
              <User className="w-4 h-4" />
              My Profile
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center gap-2 mt-1  hover:bg-gray-200">
              <CreditCard  className="w-4 h-4" />
              Billing
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center mt-1  hover:bg-gray-200 gap-2">
              <Settings className="w-4 h-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator className="my-2" />
            <hr className="text-gray-300"/>
             
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  );
}