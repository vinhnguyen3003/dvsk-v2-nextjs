import React from "react";

import { TableCell, TableRow } from "../ui/Table";
import { cn } from "@/utils";

const TableRowEmpty = ({
  children = "Không có dữ liệu",
  className,
  colSpan = 12,
  cellClassName,
}: React.TdHTMLAttributes<HTMLTableCellElement> & {
  cellClassName?: string;
}) => {
  return (
    <TableRow className={cn(className)}>
      <TableCell colSpan={colSpan} className={cn(cellClassName)}>
        {children}
      </TableCell>
    </TableRow>
  );
};

export default TableRowEmpty;
