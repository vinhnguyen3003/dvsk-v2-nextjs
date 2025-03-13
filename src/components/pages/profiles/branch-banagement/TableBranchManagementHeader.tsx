"use client";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";

const TableBranchManagementHeader = () => {
  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        <TableHead className="table-header">Tầng</TableHead>
        <TableHead className="table-header">Hoa hồng</TableHead>
        <TableHead className="table-header">ID Cấp dưới</TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableBranchManagementHeader;
