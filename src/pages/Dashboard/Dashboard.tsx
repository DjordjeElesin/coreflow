import { useGetDashboardSummaryQuery } from "@/api/endpoints/dashboard/dashboardEndpoints";

export const Dashboard = () => {
  const { data } = useGetDashboardSummaryQuery();
  return <div>Dashboard</div>;
};
