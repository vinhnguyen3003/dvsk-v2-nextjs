"use client";
import { TableHead, TableHeader, TableRow } from "@/components/ui/Table";

const TableBusinessCardHeader = () => {
  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        <TableHead className="p-2 text-center text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
          Mã giao dịch
        </TableHead>
        <TableHead className="p-2 text-center text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
          Vật phẩm
        </TableHead>
        <TableHead className="p-2 text-center text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
          Trạng thái
        </TableHead>
        <TableHead className="p-2 text-center text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
          Thời gian
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableBusinessCardHeader;
