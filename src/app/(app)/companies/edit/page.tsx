"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { ChevronLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CompanyForm } from "@/components/companies/company-form";

import companyService from "@/services/company.service";

import {
  emptyCompanyFormValues,
  ICompany,
  ICompanyFormValues,
} from "@/interfaces/company";

export default function EditCompanyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const contactId = searchParams.get("id") || "";

  const companyId = Number(contactId);

  const [company, setCompany] = useState<ICompany | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    const fetchCompany = async () => {
      if (!Number.isInteger(companyId) || companyId <= 0) {
        setError("Invalid company ID.");
        setIsLoading(false);
        return;
      }

      try {
        const result = await companyService.getCompanyById(companyId);

        if (isActive) {
          setCompany(result);
        }
      } catch (error) {
        console.error("Failed to load company:", error);

        if (isActive) {
          setError("Unable to load company details.");
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchCompany();

    return () => {
      isActive = false;
    };
  }, [companyId]);

  const handleSubmit = async (values: ICompanyFormValues) => {
    try {
      setIsSubmitting(true);

      await companyService.updateCompany(companyId, values);

      toast.success("Company updated successfully.");

      router.push("/companies");
      router.refresh();
    } catch (error) {
      console.error("Company update failed:", error);
      toast.error("Unable to update company. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="py-12 text-center text-sm text-muted-foreground">
        Loading company details...
      </div>
    );
  }

  if (error || !company) {
    return (
      <div className="space-y-4 py-8">
        <p className="text-sm text-destructive">
          {error ?? "Company not found."}
        </p>

        <Button variant="outline" onClick={() => router.push("/companies")}>
          Back to Companies
        </Button>
      </div>
    );
  }

  const defaultValues: ICompanyFormValues = {
    ...emptyCompanyFormValues,
    name: company.name,
    description: company.description ?? "",
    companyCode: company.companyCode,
    emailAddress: company.emailAddress,
    businessPhoneNumber: company.businessPhoneNumber,
    landPhoneNumber: company.landPhoneNumber ?? "",
    addressLine1: company.addressLine1 ?? "",
    addressLine2: company.addressLine2 ?? "",
    city: company.city ?? "",
    province: company.province ?? "",
    postalCode: company.postalCode ?? "",
    country: company.country ?? "",
    allowTransferStock: company.allowTransferStock,
    logo: null,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3">
        <Button variant="outline" size="icon" onClick={() => router.back()}>
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Edit Company
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Update {company.name}'s information and settings.
          </p>
        </div>
      </div>

      <CompanyForm
        key={company.id}
        defaultValues={defaultValues}
        existingLogoUrl={company.logoUrl}
        submitLabel="Save Changes"
        isSubmitting={isSubmitting}
        onSubmit={handleSubmit}
        onCancel={() => router.push("/companies")}
      />
    </div>
  );
}
