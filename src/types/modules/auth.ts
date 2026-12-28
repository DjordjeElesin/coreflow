import type { ROLES } from "@/constants";

export type TAddress = {
  city: string;
  country: string;
  state: string;
  street: string;
  postalCode: string;
  lat: number;
  lng: number;
};

export type TRole = (typeof ROLES)[keyof typeof ROLES];

export type TUser = {
  id: number;
  firstName: string;
  lastName: string;
  gender: "FEMALE" | "MALE" | null;
  email: string;
  phone: string | null;
  username: string;
  birthDate: string | null;
  education: string | null;
  profileImage: string | null;
  address: TAddress | null;
  role: TRole;
  createdAt: string;
};
