import { ICommonResponse } from "@/interfaces/common-response";
import axiosInstance from "./axiosInstance";
import {
  ICompanyData,
  ICompanyDataTable,
  ICompanyFilters,
} from "@/interfaces/company";

const companyService = {
  getAllowedCompanies: async (): Promise<ICompanyData[]> => {
    const response = await axiosInstance.get("/companies/allowed");

    return response.data.data;
  },

  getCompanies: async (
    filters: ICompanyFilters,
    page = 0,
    pageSize = 10,
  ): Promise<ICommonResponse<ICompanyDataTable>> => {
    const response = await axiosInstance.get<
      ICommonResponse<ICompanyDataTable>
    >("/companies", {
      params: filters,
    });

    return response.data;
  },
};

export default companyService;
