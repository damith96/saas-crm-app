export interface ICompanyData {
  id: number;
  name: string;
  description: string | null;
}

export interface ICreateCompanyRequest {
  name: string;
  description: string | null;
}

export interface IUpdateCompanyRequest {
  name: string;
  description: string | null;
}

export interface ICompanyFilters {
  search?: string | null;
}

export interface ICompanyDataTable {
  results: ICompanyData[];
  totalRecords: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  nextCursor?: string; // ISO date string — present when a full page was returned
}

export interface ICompany {
  id: number;
  name: string;
  description: string | null;
  companyCode: string;
  emailAddress: string;
  businessPhoneNumber: string;
  landPhoneNumber: string | null;
  addressLine1: string | null;
  addressLine2: string | null;
  city: string | null;
  province: string | null;
  postalCode: string | null;
  country: string | null;
  allowTransferStock: boolean;
  logoUrl: string | null;
}

export interface ICompanyFormValues {
  name: string;
  description: string;
  companyCode: string;
  emailAddress: string;
  businessPhoneNumber: string;
  landPhoneNumber: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  allowTransferStock: boolean;
  logo: File | null;
  removeLogo: boolean;
}

export interface ICompanyListParams {
  page: number;
  pageSize: number;
  search?: string;
}

export interface IPaginatedResponse<T> {
  data: T[];
  page: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}

export const emptyCompanyFormValues: ICompanyFormValues = {
  name: "",
  description: "",
  companyCode: "",
  emailAddress: "",
  businessPhoneNumber: "",
  landPhoneNumber: "",
  addressLine1: "",
  addressLine2: "",
  city: "",
  province: "",
  postalCode: "",
  country: "Sri Lanka",
  allowTransferStock: false,
  logo: null,
  removeLogo: false,
};
