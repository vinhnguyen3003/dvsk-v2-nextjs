//TableBranchManagementHeader.tsx
"use client";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";

const TableBranchManagementHeader = () => {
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
          Tầng
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Hoa hồng
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          ID Cấp dưới
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableBranchManagementHeader;
