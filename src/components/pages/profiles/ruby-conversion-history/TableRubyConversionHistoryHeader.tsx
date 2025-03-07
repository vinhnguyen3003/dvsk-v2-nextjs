"use client";
import Image from "next/image";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const TableRubyConversionHistoryHeader = () => {
  return (
    <TableHeader className="bg-blue-100">
      <TableRow>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Mã giao dịch
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Mạng BSC
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Số lượng WVPC
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          <span className="inline-flex items-center gap-1">
            Số lượng&ensp;
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
              alt="icon"
              width={10}
              height={10}
            />
          </span>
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

export default TableRubyConversionHistoryHeader;
