import React from "react";

import { TableCell, TableRow } from "../ui/Table";

const TableRowEmpty = ({
  children = "Không có dữ liệu",
  className,
  colSpan = 12,
  cellClassName,
}: React.TdHTMLAttributes<HTMLTableCellElement> & {
  cellClassName?: string;
}) => {
  return (
    <TableRow className={className}>
      <TableCell colSpan={colSpan} className={cellClassName}>
        {children}
      </TableCell>
    </TableRow>
  );
};

export default TableRowEmpty;
