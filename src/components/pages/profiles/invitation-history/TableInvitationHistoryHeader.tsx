import React from "react";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";

const headers = [
  { label: "ID Cấp dưới", className: "table-header" },
  { label: "Thời gian", className: "table-header" },
];

const TableInvitationHistoryHeader = () => {
  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        {headers.map((header) => (
          <TableHead key={header.label} className={header.className}>
            {header.label}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
};

export default TableInvitationHistoryHeader;
