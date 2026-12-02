"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CompanyForm } from "@/components/companies/company-form";

import companyService from "@/services/company.service";

import {
  emptyCompanyFormValues,
  ICompanyFormValues,
} from "@/interfaces/company";

export default function AddCompanyPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (values: ICompanyFormValues) => {
    try {
      setIsSubmitting(true);

      await companyService.createCompany(values);

      toast.success("Company created successfully.");

      router.push("/companies");
      router.refresh();
    } catch (error) {
      console.error("Company creation failed:", error);
      toast.error("Unable to create company. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Add New Company
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Enter your company's information and configure its settings.
          </p>
        </div>
      </div>

      <CompanyForm
        defaultValues={emptyCompanyFormValues}
        submitLabel="Save Company"
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        onCancel={() => router.push("/companies")}
      />
    </div>
  );
}
