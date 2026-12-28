import { Chip } from "@mui/material";

export const getStockLevelColor = (stock: number) => {
  if (stock > 50) return "success";
  if (stock > 0 && stock <= 20) return "warning";
  if (stock === 0) return "error";
  return "default";
};

export const stockNumberCellRenderer = (value: string) => {
  const stock = Number(value);
  const color = getStockLevelColor(stock);
  if (stock > 0) return <Chip label={`${stock} Units`} color={color} />;
  return <Chip label="Out of Stock" color={color} />;
};
