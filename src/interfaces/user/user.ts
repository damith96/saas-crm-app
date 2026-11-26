export interface IProfile {
  userId: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string | null;
  authorization: {
    role: {
      id: number;
      name: string;
      description: string;
    };
    permissions: string[];
  };
  salutation?: {
    id?: number;
    title?: string;
  };
}
