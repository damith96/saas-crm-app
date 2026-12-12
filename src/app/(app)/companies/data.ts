import { DynamicColumnConfig } from "@/components/data-table";
import { ICompanyData } from "@/interfaces/company";
import { ISearchFilterParams } from "@/interfaces/search-filter-schema";

export const searchFields: ISearchFilterParams[] = [
  {
    id: "contactType",
    name: "Contact Type",
    type: "select",
    values: [
      {
        key: "customer",
        value: "Customer",
      },
      {
        key: "supplier",
        value: "Supplier",
      },
    ],
  },
  {
    id: "businessNature",
    name: "Business Nature",
    type: "select",
    values: [
      {
        key: "Individual",
        value: "Individual",
      },
      {
        key: "Business",
        value: "Business",
      },
    ],
  },
  {
    id: "customerNameBusiness",
    placeholder: "John Doe/ Ceylon Traders",
    name: "Customer/ Business",
    type: "text",
  },
  {
    id: "numberOfEmployees",
    name: "Number of Employees",
    type: "numberrange",
  },
  {
    id: "createdAt",
    name: "Created At",
    type: "daterange",
  },
  {
    id: "businessPhone",
    name: "Business Phone",
    placeholder: "+94762646098",
    type: "text",
  },
  {
    id: "email",
    name: "Email",
    placeholder: "johndoe@example.com",
    type: "email",
  },
  {
    id: "country",
    name: "Country",
    placeholder: "Sri Lanka",
    type: "text",
  },
  {
    id: "province",
    name: "Province",
    placeholder: "Western Province",
    type: "text",
  },
  {
    id: "district",
    name: "District",
    placeholder: "Kaluthara",
    type: "text",
  },
  {
    id: "city",
    name: "City",
    placeholder: "Wadduwa",
    type: "text",
  },
];

export const columns: DynamicColumnConfig<ICompanyData>[] = [
  {
    accessorKey: "name",
    header: "Company Name",
    align: "center",
  },
  {
    accessorKey: "description",
    header: "Description",
    align: "center",
  },
];
