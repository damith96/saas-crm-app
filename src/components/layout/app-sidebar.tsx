"use client";

import Image from "next/image";
import Link from "next/link";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/components/ui/sidebar";
import { menuItems } from "@/app/(app)/menuItems";
import { CompanySwitcher } from "./company-switcher";
import { IMenuBranch } from "@/interfaces/common/side-menu-props";
import { useActiveCompany } from "@/contexts/active-company.context";

export function AppSidebar() {
  const { availableCompanies } = useActiveCompany();

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        {/* Application Branding */}
        {/* <div className="flex items-center px-2 py-2">
          <Image src="/window.svg" alt="Vertex CRM" width={25} height={25} />

          <span className="px-2 text-base font-bold tracking-tight group-data-[collapsible=icon]:hidden">
            Vertex CRM
          </span>
        </div> */}

        {/* Company Switcher */}
        <div className="group-data-[collapsible=icon]:hidden">
          <CompanySwitcher companies={availableCompanies} />
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton
                    render={<Link href={item.url} />}
                    tooltip={item.title}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter />
      <SidebarRail />
    </Sidebar>
  );
}

export default AppSidebar;
