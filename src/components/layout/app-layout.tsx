"use client";

import React from "react";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import AppSidebar from "./app-sidebar";
import TopNavbar from "../top-navbar";
import { CustomSidebarProvider } from "../custom-bar";

type Props = {
  children: React.ReactNode;
};

export function AppLayout({ children }: Props) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="min-w-0">
        <TopNavbar />
        <main className="flex-1 min-w-0 p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

export default AppLayout;
