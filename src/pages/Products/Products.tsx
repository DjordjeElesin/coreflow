import { Stack } from "@mui/material";
import { ProductsTable } from "./ProductsTable/ProductsTable";
import { ProductsFilters, useProductsFilters } from "./ProductsFilters";

export const Products = () => {
  const { filters, onFiltersChange, onResetFilters } = useProductsFilters();

  return (
    <Stack gap={3} flex={1} minHeight={0}>
      <ProductsFilters
        filters={filters}
        onFiltersChange={onFiltersChange}
        onResetFilters={onResetFilters}
      />
      <ProductsTable filters={filters} onFiltersChange={onFiltersChange} />
    </Stack>
  );
};
