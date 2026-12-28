import { logout } from "@/store/auth/authReducer";
import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

const API_URLS = {
  base: import.meta.env.VITE_COREFLOW_BE,
  dummyjson: import.meta.env.VITE_DUMMYJSON_URL,
  jsonplaceholder: import.meta.env.VITE_JSONPLACEHOLDER_URL,
  frankfurter: import.meta.env.VITE_FRANKFURTER_URL,
  alphavantage: import.meta.env.VITE_ALPHAVANTAGE_URL,
};

type ApiTarget = keyof typeof API_URLS;

export type CustomFetchArgs = FetchArgs & { target?: ApiTarget };

const customBaseQuery: BaseQueryFn<
  CustomFetchArgs,
  unknown,
  FetchBaseQueryError
> = (args, api, extraOptions) => {
  const target: ApiTarget = args.target ?? "base";
  const baseUrl = API_URLS[target];
  return fetchBaseQuery({
    baseUrl,
    credentials: "include",
  })(args, api, extraOptions);
};

const customBaseQueryWithReauth: BaseQueryFn<
  CustomFetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await customBaseQuery(args, api, extraOptions);
  if (result.error?.status === 401) {
    const refresh = await customBaseQuery(
      { url: "/auth/refresh", method: "POST" },
      api,
      extraOptions,
    );
    if (refresh.data) result = await customBaseQuery(args, api, extraOptions);
    else api.dispatch(logout());
  }
  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: customBaseQueryWithReauth,
  tagTypes: [
    "Auth",
    "Customer",
    "Dashboard",
    "Employees",
    "EmployeeDetails",
    "Products",
    "ProductDetails",
  ],
  endpoints: () => ({}),
});
