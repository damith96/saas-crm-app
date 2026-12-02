"use client";

import { useCallback, useEffect, useState } from "react";

import companyService from "@/services/company.service";
import { ICompanyData, ICompanyDataTable } from "@/interfaces/company";

import {
  DataTable,
  DynamicColumnConfig,
  IPagination,
} from "@/components/data-table";

import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { ActionConfig } from "@/components/data-table";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { columns, searchFields } from "./data";
import SearchFilter from "@/components/search-filter";

export default function CompaniesPage() {
  const [data, setData] = useState<ICompanyDataTable>();
  const [totalRecords, setTotalRecords] = useState(0);

  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const [search, setSearch] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const fetchCompanies = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);

      const response = await companyService.getCompanies({}, page, pageSize);

      setData(response.data);
      setTotalRecords(response.data.totalRecords);
    } catch (error) {
      console.error("Failed to fetch companies:", error);
      setError("Unable to load companies. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }, [page, pageSize, search]);

  useEffect(() => {
    fetchCompanies();
  }, [fetchCompanies]);

  // Assumption: your DataTable callback provides page and pageSize.
  const handlePagination = (next: IPagination) => {
    setPage(next.page);
    setPageSize(next.pageSize);
  };

  // We'll connect Edit and Archive actions after confirming
  // your DataTable action configuration.
  const actions: ActionConfig<ICompanyData>[] = [
    {
      label: "Edit",
      onClick: (company: ICompanyData) => {
        router.push(`/companies/${company.id}/edit`);
      },
    },
    {
      label: "Archive",
      onClick: (company: ICompanyData) => {
        // We'll connect the archive confirmation next.
        console.log("Archive company:", company.id);
      },
    },
  ];

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handleSearchFilters = (filters: Record<string, any>) => {
    console.log("Search filters applied:", filters);
    // Implement your filter logic here, possibly updating the fetchCompanies call.
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Companies</h1>
          <p className="text-sm text-muted-foreground">
            Manage all companies within your organization.
          </p>
        </div>

        <Button className="py-4" onClick={() => router.push("/companies/add")}>
          <Plus className="h-4 w-4" />
          Add Company
        </Button>
      </div>

      <SearchFilter
        fields={searchFields}
        initialValues={{}}
        onSearch={handleSearchFilters}
      />

      <div className="rounded-xl border bg-card shadow-sm">
        <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-semibold">All Companies</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {totalRecords} companies found
            </p>
          </div>

          <div className="w-full sm:max-w-sm">
            <SearchInput
              value={search}
              onChange={handleSearch}
              placeholder="Search companies..."
            />
          </div>
        </div>

        <div className="border-t">
          {error ? (
            <div className="flex flex-col items-center gap-3 py-12">
              <p className="text-sm text-destructive">{error}</p>
              <button
                onClick={fetchCompanies}
                className="text-sm font-medium underline"
              >
                Try again
              </button>
            </div>
          ) : (
            <DataTable
              // key={debouncedSearch}
              dataColumns={columns}
              data={data?.results ?? []}
              actions={actions}
              totalRecords={totalRecords}
              onPaginationChange={handlePagination}
            />
          )}

          {isLoading && (
            <div className="py-3 text-center text-sm text-muted-foreground">
              Loading companies...
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
