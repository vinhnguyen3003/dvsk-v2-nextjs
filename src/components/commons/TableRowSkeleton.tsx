import React from "react";

import { TableCell, TableRow } from "../ui/Table";
import LoadingTable from "./LoadingTable";

const TableRowSkeleton = ({}: { className?: string }) => {
  return (
    <TableRow>
      <TableCell colSpan={12} className="">
        <LoadingTable />
      </TableCell>
    </TableRow>
  );
};

export default TableRowSkeleton;
