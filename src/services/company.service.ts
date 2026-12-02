import { ICommonResponse } from "@/interfaces/common-response";
import axiosInstance from "./axiosInstance";
import {
  ICompanyData,
  ICompanyDataTable,
  ICompanyFilters,
  ICompanyFormValues,
  ICreateCompanyRequest,
  IUpdateCompanyRequest,
} from "@/interfaces/company";

const toFormData = (values: ICompanyFormValues) => {
  const formData = new FormData();

  Object.entries(values).forEach(([key, value]) => {
    if (key === "logo") {
      if (value instanceof File) {
        formData.append("logo", value);
      }
      return;
    }

    if (value !== null && value !== undefined) {
      formData.append(key, String(value));
    }
  });

  return formData;
};

const companyService = {
  getAllowedCompanies: async (): Promise<ICompanyData[]> => {
    const response = await axiosInstance.get("/companies/allowed");

    return response.data.data;
  },

  getCompanies: async (
    filters?: ICompanyFilters,
    page = 1,
    pageSize = 10,
  ): Promise<ICommonResponse<ICompanyDataTable>> => {
    const response = await axiosInstance.get<
      ICommonResponse<ICompanyDataTable>
    >("/companies", {
      params: {
        ...filters,
        page,
        pageSize,
      },
    });

    return response.data;
  },

  // getCompanies: async (
  //   params: ICompanyListParams
  // ): Promise<IPaginatedResponse<ICompany>> => {
  //   const response = await axiosInstance.get("/companies", {
  //     params,
  //   });

  //   return response.data.data;
  // },

  getCompanyById: async (id: number): Promise<ICompanyData> => {
    const response = await axiosInstance.get(`/companies/${id}`);

    return response.data.data;
  },

  createCompany: async (values: ICompanyFormValues): Promise<ICompanyData> => {
    const response = await axiosInstance.post("/companies", toFormData(values));

    return response.data.data;
  },

  updateCompany: async (
    id: number,
    values: ICompanyFormValues,
  ): Promise<ICompanyDataTable> => {
    const response = await axiosInstance.put(
      `/companies/${id}`,
      toFormData(values),
    );

    return response.data.data;
  },

  deleteCompany: async (id: number): Promise<void> => {
    await axiosInstance.delete(`/companies/${id}`);
  },
};

export default companyService;
