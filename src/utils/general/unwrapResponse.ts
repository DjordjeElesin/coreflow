import type { TApiResponse } from "@/types";

export const unwrapResponse = <T>(res: unknown) =>
  (res as TApiResponse<T>).data as T;
