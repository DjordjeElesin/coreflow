import { PagePanel } from "@/styles";
import { EmployeesTable } from "./EmployeesTable";
import { EmployeesFilters, useEmployeesFilters } from "./EmployeesFilters";

export const Employees = () => {
  const { filters, onFiltersChange, onResetFilters } = useEmployeesFilters();
  return (
    <PagePanel>
      <EmployeesFilters
        filters={filters}
        onFiltersChange={onFiltersChange}
        onResetFilters={onResetFilters}
      />
      <EmployeesTable filters={filters} onFiltersChange={onFiltersChange} />
    </PagePanel>
  );
};
