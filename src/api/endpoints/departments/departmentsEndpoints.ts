import { baseApi } from "@/api/baseApi";
import type { TDepartment } from "@/types";
import { unwrapResponse } from "@/utils/general/unwrapResponse";

const departmentsEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDepartments: builder.query<TDepartment[], void>({
      query: () => ({ url: "/departments" }),
      transformResponse: unwrapResponse<TDepartment[]>,
    }),
  }),
});

export const { useGetDepartmentsQuery } = departmentsEndpoints;
