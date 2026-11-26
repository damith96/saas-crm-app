export interface ICompany {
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
