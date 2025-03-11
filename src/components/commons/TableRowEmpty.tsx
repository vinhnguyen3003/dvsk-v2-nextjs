import React from "react";

import { TableCell, TableRow } from "../ui/Table";

const TableRowEmpty = () => {
  return (
    <TableRow>
      <TableCell colSpan={12}>Không tìm thấy dữ liệu</TableCell>
    </TableRow>
  );
};

export default TableRowEmpty;
