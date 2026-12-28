import type { TGetEmployeesParams } from "@/api/endpoints/employees";
import type { TContractType, TSortOrder } from "@/types";
import { useSearchParams } from "react-router-dom";

export type TEmployeesFilters = TGetEmployeesParams;

export const useEmployeesFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: TEmployeesFilters = {
    page: Number(searchParams.get("page") ?? 0),
    search: searchParams.get("search") ?? undefined,
    departmentId: searchParams.get("departmentId")
      ? Number(searchParams.get("departmentId"))
      : undefined,
    positionId: searchParams.get("positionId")
      ? Number(searchParams.get("positionId"))
      : undefined,
    contractType:
      (searchParams.get("contractType") as TContractType) ?? undefined,
    sortBy: searchParams.get("sortBy") ?? undefined,
    sortOrder: (searchParams.get("sortOrder") as TSortOrder) ?? undefined,
  };

  const onFiltersChange = <K extends keyof TEmployeesFilters>(
    name: K,
    value: TEmployeesFilters[K],
  ) =>
    setSearchParams((prev) => {
      if (value) prev.set(name, String(value));
      else prev.delete(name);

      if (name !== "page") prev.set("page", "0");
      return prev;
    });

  const onResetFilters = () => setSearchParams({});

  return { filters, onFiltersChange, onResetFilters };
};
