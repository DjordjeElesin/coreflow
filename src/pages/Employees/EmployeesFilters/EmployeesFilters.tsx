import { DropdownSelect } from "@/components/DropdownSelect";
import { SearchBar } from "@/components/SearchBar";
import { FilterContainer, FilterRow } from "@/styles";
import { Button } from "@mui/material";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import type { TEmployeesFilters } from "./useEmployeesFilters";
import { useGetDepartmentsQuery } from "@/api/endpoints/departments";
import { useGetPositionsQuery } from "@/api/endpoints/employees";
import { findSelectedOption, toSelectOptions } from "@/utils/general";

type TEmployeesFiltersProps = {
  filters: TEmployeesFilters;
  onFiltersChange: <K extends keyof TEmployeesFilters>(
    field: K,
    value: TEmployeesFilters[K],
  ) => void;
  onResetFilters: () => void;
};

export const EmployeesFilters = ({
  filters,
  onFiltersChange,
  onResetFilters,
}: TEmployeesFiltersProps) => {
  const { data: departments, isLoading: isLoadingDepartments } =
    useGetDepartmentsQuery();
  const { data: positions, isLoading: isLoadingPositions } =
    useGetPositionsQuery();

  const departmentOptions = toSelectOptions(departments);
  const positionOptions = toSelectOptions(positions);

  const isLoading = isLoadingDepartments || isLoadingPositions;

  return (
    <FilterContainer>
      <FilterRow>
        <SearchBar
          size="small"
          onSearch={(value) => onFiltersChange("search", value)}
          value={filters.search ?? ""}
          placeholder="Search employees"
        />
        <DropdownSelect
          size="small"
          placeholder="All departments"
          value={findSelectedOption(departmentOptions, filters.departmentId)}
          options={departmentOptions}
          disabled={isLoading}
          onChange={(option) =>
            onFiltersChange("departmentId", Number(option.id))
          }
        />
        <DropdownSelect
          size="small"
          placeholder="All positions"
          value={findSelectedOption(positionOptions, filters.positionId)}
          options={positionOptions}
          disabled={isLoading}
          onChange={(option) =>
            onFiltersChange("positionId", Number(option.id))
          }
        />
        <Button
          id="employees-filters-reset"
          color="inherit"
          startIcon={<RestartAltIcon />}
          onClick={onResetFilters}
        >
          Reset
        </Button>
      </FilterRow>
    </FilterContainer>
  );
};
