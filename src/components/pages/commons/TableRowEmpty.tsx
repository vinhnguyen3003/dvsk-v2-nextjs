"use client";
import React from "react";
import { TableCell, TableRow } from "@/components/ui/Table";

const TableRowEmpty = () => {
  return (
    <TableRow>
      <TableCell colSpan={12}>
        <div className="w-full py-10 text-center text-xl">Không có dữ liệu</div>
      </TableCell>
    </TableRow>
  );
};

export default TableRowEmpty;
