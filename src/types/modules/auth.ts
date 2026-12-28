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
  gender: "FEMALE" | "MALE";
  email: string;
  phone: string;
  username: string;
  birthDate: string;
  profileImage: string;
  address: TAddress;
  role: TRole;
  createdAt: string;
};
