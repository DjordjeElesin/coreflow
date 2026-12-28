import { useGetEmployeesQuery } from "@/api/endpoints/employees";
import { TableList } from "@/components/TableList";
import { useNavigate } from "react-router-dom";
import type { TEmployeesFilters } from "./EmployeesFilters/useEmployeesFilters";
import { employeesColumnDefs } from "./employeesColumnDefs";

type TEmployeesTableProps = {
  filters: TEmployeesFilters;
  onFiltersChange: <K extends keyof TEmployeesFilters>(
    field: K,
    value: TEmployeesFilters[K],
  ) => void;
};

export const EmployeesTable = ({
  filters,
  onFiltersChange,
}: TEmployeesTableProps) => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetEmployeesQuery(filters);

  return (
    <TableList
      columns={employeesColumnDefs}
      rows={data?.data ?? []}
      count={data?.total}
      page={data?.page}
      isLoading={isLoading}
      onRowClicked={({ id }) => navigate(`/employees/${id}`)}
      onPageChange={(page) => onFiltersChange("page", page)}
    />
  );
};
