import { PagePanel } from "@/styles";
import { ProductsTable } from "./ProductsTable/ProductsTable";
import { ProductsFilters, useProductsFilters } from "./ProductsFilters";

export const Products = () => {
  const { filters, onFiltersChange, onResetFilters } = useProductsFilters();

  return (
    <PagePanel>
      <ProductsFilters
        filters={filters}
        onFiltersChange={onFiltersChange}
        onResetFilters={onResetFilters}
      />
      <ProductsTable filters={filters} onFiltersChange={onFiltersChange} />
    </PagePanel>
  );
};
