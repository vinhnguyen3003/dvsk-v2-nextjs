import React from "react";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";

const TableInvitationHistoryHeader = () => {
  return (
    <TableHeader className="bg-blue-100">
      <TableRow>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          ID
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Username
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          ID Cấp dưới
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Thời gian
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableInvitationHistoryHeader;
