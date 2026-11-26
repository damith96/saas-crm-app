"use client";

import { AppLayout } from "@/components/layout/app-layout";
import { ActiveCompanyProvider } from "@/contexts/active-company.context";
import { AuthGuard } from "@/guards/auth.guard";
import type { ReactNode } from "react";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <AuthGuard>
      <ActiveCompanyProvider>
        <AppLayout>{children}</AppLayout>
      </ActiveCompanyProvider>
    </AuthGuard>
  );
}
