import React from "react";

import { TableCell, TableRow } from "../ui/Table";
import LoadingTable from "./LoadingTable";

const TableRowSkeleton = ({}: { className?: string }) => {
  return (
    <TableRow>
      <TableCell colSpan={12} className="bg-[#F4F4ED]">
        <LoadingTable />
      </TableCell>
    </TableRow>
  );
};

export default TableRowSkeleton;
