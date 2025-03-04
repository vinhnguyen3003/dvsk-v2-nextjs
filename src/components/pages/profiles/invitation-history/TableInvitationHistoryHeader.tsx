import React from "react";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";

const TableInvitationHistoryHeader = () => {
  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        <TableHead className="p-4 text-center text-lg font-bold text-[#0D49AA]">
          ID
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-[#0D49AA]">
          Username
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-[#0D49AA]">
          ID Cấp dưới
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-[#0D49AA]">
          Thời gian
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableInvitationHistoryHeader;
