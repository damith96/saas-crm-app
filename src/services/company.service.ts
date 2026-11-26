import axiosInstance from "./axiosInstance";
import { ICompany, ICompanyFilters } from "@/interfaces/company";

const companyService = {
  getAllowedCompanies: async (): Promise<ICompany[]> => {
    const response = await axiosInstance.get("/companies/allowed");

    return response.data.data;
  },

  getCompanies: async (
    filters: ICompanyFilters,
    page = 0,
    pageSize = 10,
  ): Promise<IPaginatedResponse<ICompany>> => {
    const response = await axiosInstance.get("companies", {
      params: filters,
    });
  },
};

export default companyService;
