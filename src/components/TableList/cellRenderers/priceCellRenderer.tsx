import { formatCurrency } from "@/utils/formatCurrency";

export const priceCellRenderer = (value: string) =>
  formatCurrency(Number(value));
