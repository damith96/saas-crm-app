export interface IContact {
  id: number;
  firstName: string;
  lastName: string;
  email: string | null;
  phoneNumber: string | null;
  jobTitle: string | null;
  description?: string | null;
}

export interface ICreateContactRequest {
  firstName: string;
  lastName: string;
  email?: string | null;
  phoneNumber?: string | null;
  jobTitle?: string | null;
  description?: string | null;
}
