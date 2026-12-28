import { STOCK_LEVELS } from "@/constants";

export type TApiResponse<T> = {
  status: "success" | "error";
  data: T;
  message?: string;
};

export type TPaginatedApiResponse<T> = TApiResponse<T> & {
  total?: number;
  page?: number;
  pageSize?: number;
};

export type TStockLevels = (typeof STOCK_LEVELS)[keyof typeof STOCK_LEVELS];

export type TSortOrder = "asc" | "desc";

export type TSelectOption = {
  id: string | number;
  value: string;
};
