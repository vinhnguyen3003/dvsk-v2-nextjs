"use client";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import Image from "next/image";

const TableRewardHistoryHeader = () => {
  return (
    <TableHeader className="bg-blue-100">
      <TableRow>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          ID
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Tầng
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Hoa hồng
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Mã giao dịch
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          <span className="inline-flex items-center gap-1">
            Số lượng
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
              alt="icon"
              width={10}
              height={10}
            />
          </span>
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          Loại
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-blue-600">
          thời gian
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableRewardHistoryHeader;
