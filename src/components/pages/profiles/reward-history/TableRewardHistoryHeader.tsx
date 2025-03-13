"use client";
import Image from "next/image";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const TableRewardHistoryHeader = () => {
  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        <TableHead className="p-2 text-center text-[20px] text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
          ID
        </TableHead>
        <TableHead className="p-2 text-center text-[20px] text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
          Tầng
        </TableHead>
        <TableHead className="p-2 text-center text-[20px] text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
          Hoa hồng
        </TableHead>
        <TableHead className="p-2 text-center text-[20px] text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
          Mã giao dịch
        </TableHead>
        <TableHead className="p-2 text-center text-[20px] text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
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
        <TableHead className="p-2 text-center text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
          Loại
        </TableHead>
        <TableHead className="p-2 text-center text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg">
          Thời gian
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableRewardHistoryHeader;
