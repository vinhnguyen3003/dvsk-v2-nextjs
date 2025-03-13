"use client";
import Image from "next/image";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const TableRubyConversionHistoryHeader = () => {
  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        <TableHead className="table-header text-[20px] text-[#0D49AA]">
          Mã giao dịch
        </TableHead>
        <TableHead className="table-header text-[20px] text-[#0D49AA]">
          Mạng BSC
        </TableHead>
        <TableHead className="table-header text-[20px] text-[#0D49AA]">
          Số lượng WVPC
        </TableHead>
        <TableHead className="table-header text-[20px] text-[#0D49AA]">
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
        <TableHead className="table-header text-[20px] text-[#0D49AA]">
          Trạng thái
        </TableHead>
        <TableHead className="table-header text-[20px] text-[#0D49AA]">
          Thời gian
        </TableHead>
        <TableHead className="table-header text-[20px] text-[#0D49AA]">
          Xem chi tiết
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableRubyConversionHistoryHeader;
