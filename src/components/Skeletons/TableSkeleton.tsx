import { Skeleton, TableCell, TableRow } from "@mui/material";

export const TableSkeleton = ({ columnsCount }: { columnsCount: number }) => {
  const rows = Array.from({ length: 20 }, (_, i) => `table-list-row-${i}`);
  const columns = Array.from(
    { length: columnsCount },
    (_, i) => `table-list-column-${i}`,
  );

  return rows.map((row) => (
    <TableRow key={row}>
      {columns.map((column) => (
        <TableCell key={column}>
          <Skeleton key={column} variant="text" width="100%" />
        </TableCell>
      ))}
    </TableRow>
  ));
};
