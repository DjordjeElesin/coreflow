import type { CONTRACT_TYPES } from "@/constants";
import type { TUser } from "./auth";

export type TContractType = (typeof CONTRACT_TYPES)[keyof typeof CONTRACT_TYPES];

export type TPosition = {
  id: number;
  name: string;
};

export type TDepartment = {
  id: number;
  name: string;
  description: string;
  manager: TEmployee;
};

export type TEmployee = TUser & {
  department: TDepartment;
  position: TPosition;
  hireDate: string;
  lastLeaveResetYear: number;
  leaveBalance: number;
  salary: number;
  contractType: TContractType;
};
