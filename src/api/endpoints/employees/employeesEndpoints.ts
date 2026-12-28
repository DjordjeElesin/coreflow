import { baseApi } from "@/api/baseApi";
import type {
  TContractType,
  TEmployee,
  TPaginatedApiResponse,
  TPosition,
  TSortOrder,
} from "@/types";
import { unwrapResponse } from "@/utils/general";

export type TGetEmployeesParams = {
  page: number;
  search?: string;
  departmentId?: number;
  positionId?: number;
  contractType?: TContractType;
  sortBy?: string;
  sortOrder?: TSortOrder;
};

const employeesEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEmployees: builder.query<
      TPaginatedApiResponse<TEmployee[]>,
      TGetEmployeesParams
    >({
      query: (params) => ({ url: "/employees", params }),
    }),
    getEmployeeById: builder.query<TEmployee, { id?: string }>({
      query: ({ id }) => ({ url: `/employees/${id}` }),
      transformResponse: unwrapResponse<TEmployee>,
    }),
    getPositions: builder.query<TPosition[], void>({
      query: () => ({ url: "/employees/positions" }),
      transformResponse: unwrapResponse<TPosition[]>,
    }),
  }),
});

export const {
  useGetEmployeesQuery,
  useGetEmployeeByIdQuery,
  useGetPositionsQuery,
} = employeesEndpoints;
