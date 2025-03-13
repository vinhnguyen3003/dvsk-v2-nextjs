"use client";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";

const TableBranchManagementHeader = () => {
  return (
    <TableHeader>
      <TableRow className="bg-[#E7EBEB]">
        <TableHead className="p-4 text-center text-lg font-bold text-[#0D49AA]">
          Tầng
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-[#0D49AA]">
          Hoa hồng
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-[#0D49AA]">
          ID Cấp dưới
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableBranchManagementHeader;
