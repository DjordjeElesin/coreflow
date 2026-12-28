import { baseApi } from "@/api/baseApi";

const dashboardEndpoints = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getDashboardSummary: builder.query<void, void>({
      query: () => ({
        url: "/dashboard/summary",
      }),
    }),
  }),
});

export const { useGetDashboardSummaryQuery } = dashboardEndpoints;
