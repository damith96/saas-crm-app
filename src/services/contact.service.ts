import axiosInstance from "./axiosInstance";
import { IContact, ICreateContactRequest } from "@/interfaces/contact";

const contactService = {
  getContacts: async (companyId: number): Promise<IContact[]> => {
    const response = await axiosInstance.get(
      `/companies/${companyId}/contacts`,
    );

    return response.data.data;
  },

  createContact: async (companyId: number, request: ICreateContactRequest) => {
    const response = await axiosInstance.post(
      `/companies/${companyId}/contacts`,
      request,
    );

    return response.data;
  },
};

export default contactService;
