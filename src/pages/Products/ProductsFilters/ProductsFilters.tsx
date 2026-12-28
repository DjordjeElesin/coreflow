import { SearchBar } from "@/components/SearchBar";
import { FilterContainer, FilterRow } from "@/styles";
import { Button } from "@mui/material";
import RestartAltIcon from "@mui/icons-material/RestartAlt";
import { DropdownSelect } from "@/components/DropdownSelect";
import type { TProductsFilters } from "./useProductsFilters";
import { useGetProductCategoriesQuery } from "@/api/endpoints/products/productsEndpoints";
import { findSelectedOption, toSelectOptions } from "@/utils/general";
import { ProductQuickFilters } from "./ProductQuickFilters";

type TProductsFiltersProps = {
  filters: TProductsFilters;
  onFiltersChange: <K extends keyof TProductsFilters>(
    field: K,
    value: TProductsFilters[K],
  ) => void;
  onResetFilters: () => void;
};

export const ProductsFilters = ({
  filters,
  onFiltersChange,
  onResetFilters,
}: TProductsFiltersProps) => {
  const { data: categories, isLoading } = useGetProductCategoriesQuery();

  const categoryOptions = toSelectOptions(categories);

  return (
    <FilterContainer>
      <FilterRow>
        <SearchBar
          size="small"
          onSearch={(value) => onFiltersChange("search", value)}
          value={filters.search ?? ""}
          placeholder="Search products"
        />
        <DropdownSelect
          size="small"
          placeholder="All categories"
          value={findSelectedOption(categoryOptions, filters.categoryId)}
          options={categoryOptions}
          disabled={isLoading}
          onChange={(option) =>
            onFiltersChange("categoryId", Number(option.id))
          }
        />
        <Button
          id="products-filters-reset"
          color="inherit"
          startIcon={<RestartAltIcon />}
          onClick={onResetFilters}
        >
          Reset
        </Button>
      </FilterRow>
      <ProductQuickFilters
        stock={filters.stock}
        onFiltersChange={onFiltersChange}
      />
    </FilterContainer>
  );
};
