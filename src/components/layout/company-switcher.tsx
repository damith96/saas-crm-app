"use client";

import { Building2, Check, ChevronsUpDown } from "lucide-react";

import { IMenuBranch } from "@/interfaces/common/side-menu-props";
import { LoggedUserDataStore } from "@/data/logged-user.datastore";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { Button } from "@/components/ui/button";
import { useActiveCompany } from "@/contexts/active-company.context";
import { cn } from "@/lib/utils";

interface CompanySwitcherProps {
  companies: IMenuBranch[];
}

export function CompanySwitcher({ companies }: CompanySwitcherProps) {
  const { activeCompany } = useActiveCompany();

  const handleCompanyChange = (company: IMenuBranch) => {
    LoggedUserDataStore.getInstance().setSelectedBranch(company);
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className={cn(
          "flex w-full items-center gap-2 rounded-lg border border-border",
          "bg-background px-2.5 py-2 text-left transition-colors",
          "hover:bg-accent hover:text-accent-foreground",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-ring",
        )}
      >
        <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
          <Building2 className="size-4" />
        </div>

        <div className="flex min-w-0 flex-1 flex-col group-data-[collapsible=icon]:hidden">
          <span className="text-[11px] text-muted-foreground">
            Active company
          </span>

          <span className="truncate text-sm font-medium">
            {activeCompany?.name ?? "Select company"}
          </span>
        </div>

        <ChevronsUpDown className="size-4 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden" />
      </DropdownMenuTrigger>

      <DropdownMenuContent align="start" side="bottom" className="w-64">
        <div className="px-2 py-2">
          <p className="text-sm font-semibold">Switch company</p>

          <p className="text-xs text-muted-foreground">
            Select a company to manage
          </p>
        </div>

        <DropdownMenuSeparator />

        {companies.length > 0 ? (
          companies.map((company) => {
            const isSelected = activeCompany?.id === company.id;

            return (
              <DropdownMenuItem
                key={company.id}
                onClick={() => handleCompanyChange(company)}
                className="flex cursor-pointer items-center gap-2 py-2"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-md bg-muted">
                  <Building2 className="size-4 text-muted-foreground" />
                </div>

                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="truncate text-sm font-medium">
                    {company.name}
                  </span>

                  {company.description && (
                    <span className="truncate text-xs text-muted-foreground">
                      {company.description}
                    </span>
                  )}
                </div>

                {isSelected && (
                  <Check className="size-4 shrink-0 text-primary" />
                )}
              </DropdownMenuItem>
            );
          })
        ) : (
          <div className="px-2 py-6 text-center">
            <Building2 className="mx-auto mb-2 size-5 text-muted-foreground" />

            <p className="text-sm font-medium">No companies available</p>

            <p className="mt-1 text-xs text-muted-foreground">
              No assigned companies were found.
            </p>
          </div>
        )}

        <DropdownMenuSeparator />

        <div className="px-2 py-1.5">
          <p className="text-xs text-muted-foreground">
            Contact your administrator to manage company access.
          </p>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
