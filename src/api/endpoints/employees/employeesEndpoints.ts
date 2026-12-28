import { baseApi } from "@/api/baseApi";
import type {
  TAddress,
  TContractType,
  TEmployee,
  TPaginatedApiResponse,
  TPosition,
  TRole,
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

export type TCreateEmployeeBody = {
  firstName: string;
  lastName: string;
  email: string;
  username: string;
  password: string;
  gender: "FEMALE" | "MALE" | "OTHER";
  role: TRole;
  contractType: TContractType;
  salary: number;
  departmentId: number;
  positionId: number;
  hireDate?: string;
  leaveBalance?: number;
  phone?: string;
  birthDate?: string;
  education?: string;
  address?: Omit<TAddress, "lat" | "lng">;
};

export type TUpdateEmployeeBody = Partial<
  Pick<
    TCreateEmployeeBody,
    | "contractType"
    | "salary"
    | "departmentId"
    | "positionId"
    | "hireDate"
    | "leaveBalance"
  >
>;

const employeesEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getEmployees: builder.query<
      TPaginatedApiResponse<TEmployee[]>,
      TGetEmployeesParams
    >({
      query: (params) => ({ url: "/employees", params }),
      providesTags: ["Employees"],
    }),
    getEmployeeById: builder.query<TEmployee, { id?: string }>({
      query: ({ id }) => ({ url: `/employees/${id}` }),
      transformResponse: unwrapResponse<TEmployee>,
      providesTags: ["EmployeeDetails"],
    }),
    getPositions: builder.query<TPosition[], void>({
      query: () => ({ url: "/employees/positions" }),
      transformResponse: unwrapResponse<TPosition[]>,
    }),
    createEmployee: builder.mutation<TEmployee, TCreateEmployeeBody>({
      query: (body) => ({
        url: "/employees",
        method: "POST",
        body,
      }),
      transformResponse: unwrapResponse<TEmployee>,
      invalidatesTags: ["Employees"],
    }),
    updateEmployee: builder.mutation<
      TEmployee,
      { id: number; body: TUpdateEmployeeBody }
    >({
      query: ({ id, body }) => ({
        url: `/employees/${id}`,
        method: "PATCH",
        body,
      }),
      transformResponse: unwrapResponse<TEmployee>,
      invalidatesTags: ["Employees", "EmployeeDetails"],
    }),
    deleteEmployee: builder.mutation<void, number>({
      query: (id) => ({ url: `/employees/${id}`, method: "DELETE" }),
      invalidatesTags: ["Employees"],
    }),
  }),
});

export const {
  useGetEmployeesQuery,
  useGetEmployeeByIdQuery,
  useGetPositionsQuery,
  useCreateEmployeeMutation,
  useUpdateEmployeeMutation,
  useDeleteEmployeeMutation,
} = employeesEndpoints;
