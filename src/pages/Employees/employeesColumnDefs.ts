import { defaultCellRenderer } from "@/components/TableList/cellRenderers/defaultCellRenderer";
import { chipCellRenderer } from "@/components/TableList/cellRenderers/chipCellRenderer";
import { thumbnailCellRenderer } from "@/components/TableList/cellRenderers/thumbnailCellRenderer";
import type { TColumn } from "@/components/TableList/TableList";
import type { TEmployee } from "@/types";

export const employeesColumnDefs: TColumn<TEmployee>[] = [
  {
    id: "profileImage",
    label: "",
    cellRenderer: thumbnailCellRenderer,
  },
  {
    id: "name",
    label: "Name",
    valueGetter: (row) => `${row.firstName} ${row.lastName}`,
    cellRenderer: defaultCellRenderer,
  },
  {
    id: "email",
    label: "Email",
    cellRenderer: defaultCellRenderer,
  },
  {
    id: "department.name",
    label: "Department",
    cellRenderer: chipCellRenderer,
  },
  {
    id: "position.name",
    label: "Position",
    cellRenderer: defaultCellRenderer,
  },
  {
    id: "phone",
    label: "Phone",
    cellRenderer: defaultCellRenderer,
  },
];
