import React from "react";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";

const TableInvitationHistoryHeader = () => {
  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        <TableHead className="table-header">ID Cấp dưới</TableHead>
        <TableHead className="table-header">Thời gian</TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableInvitationHistoryHeader;
