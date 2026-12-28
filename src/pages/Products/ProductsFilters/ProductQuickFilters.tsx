import { Box, Chip } from "@mui/material";
import type { TProductsFilters } from "./useProductsFilters";
import type { TStockLevels } from "@/types";
import { STOCK_LEVELS } from "@/constants";

type TInventoryQuickFiltersProps = {
  onFiltersChange: <K extends keyof TProductsFilters>(
    name: K,
    value: TProductsFilters[K],
  ) => void;
  stock?: TStockLevels;
};

const stockQuickFilters = [
  { label: "In Stock", value: STOCK_LEVELS.IN_STOCK },
  { label: "Low Stock", value: STOCK_LEVELS.LOW_STOCK },
  { label: "Out of Stock", value: STOCK_LEVELS.OUT_OF_STOCK },
];

export const ProductQuickFilters = ({
  onFiltersChange,
  stock,
}: TInventoryQuickFiltersProps) => {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
      {stockQuickFilters.map(({ label, value }) => (
        <Chip
          key={label}
          label={label}
          onClick={() => onFiltersChange("stock", value)}
          color={stock === value ? "primary" : "default"}
        />
      ))}
    </Box>
  );
};
