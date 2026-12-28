import { Stack } from "@mui/material";
import { EmployeesTable } from "./EmployeesTable";
import { EmployeesFilters, useEmployeesFilters } from "./EmployeesFilters";

export const Employees = () => {
  const { filters, onFiltersChange, onResetFilters } = useEmployeesFilters();
  return (
    <Stack gap={3} flex={1} minHeight={0}>
      <EmployeesFilters
        filters={filters}
        onFiltersChange={onFiltersChange}
        onResetFilters={onResetFilters}
      />
      <EmployeesTable filters={filters} onFiltersChange={onFiltersChange} />
    </Stack>
  );
};
