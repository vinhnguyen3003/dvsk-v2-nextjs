import React from "react";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";

const TableHistoryOfBlessingHeader = () => {
  return (
    <TableHeader>
      <TableRow className="bg-blue-100">
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          ID
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Số lượng
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Trạng thái
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Thời gian
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableHistoryOfBlessingHeader;
