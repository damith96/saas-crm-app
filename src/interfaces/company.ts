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
  search: string | null;
}

export interface ICompanyDataTable {
  results: ICompanyData[];
  totalRecords: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
  nextCursor?: string; // ISO date string — present when a full page was returned
}
