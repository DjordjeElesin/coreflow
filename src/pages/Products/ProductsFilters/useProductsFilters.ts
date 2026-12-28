import type { TGetProductsParams } from "@/api/endpoints/products/productsEndpoints";
import type { TSortOrder, TStockLevels } from "@/types";
import { useSearchParams } from "react-router-dom";

export type TProductsFilters = TGetProductsParams;

export const useProductsFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: TProductsFilters = {
    page: Number(searchParams.get("page") ?? 0),
    search: searchParams.get("search") ?? undefined,
    categoryId: searchParams.get("categoryId")
      ? Number(searchParams.get("categoryId"))
      : undefined,
    stock: (searchParams.get("stock") as TStockLevels) ?? undefined,
    sortBy: searchParams.get("sortBy") ?? undefined,
    sortOrder: (searchParams.get("sortOrder") as TSortOrder) ?? undefined,
  };

  const onFiltersChange = <K extends keyof TProductsFilters>(
    name: K,
    value: TProductsFilters[K],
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
