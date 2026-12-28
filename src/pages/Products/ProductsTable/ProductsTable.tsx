import { TableList } from "@/components/TableList";
import type { TProductsFilters } from "../ProductsFilters/useProductsFilters";
import { useGetProductsQuery } from "@/api/endpoints/products/productsEndpoints";
import { productsColumnDefs } from "./productsColumnDefs";
import { useNavigate } from "react-router-dom";

type TProductsTableProps = {
  filters: TProductsFilters;
  onFiltersChange: <K extends keyof TProductsFilters>(
    field: K,
    value: TProductsFilters[K],
  ) => void;
};

export const ProductsTable = ({
  filters,
  onFiltersChange,
}: TProductsTableProps) => {
  const navigate = useNavigate();
  const { data, isLoading } = useGetProductsQuery(filters);

  return (
    <TableList
      columns={productsColumnDefs}
      rows={data?.data ?? []}
      count={data?.total}
      page={data?.page}
      isLoading={isLoading}
      onRowClicked={({ id }) => navigate(`/products/${id}`)}
      onPageChange={(page) => onFiltersChange("page", page)}
    />
  );
};
