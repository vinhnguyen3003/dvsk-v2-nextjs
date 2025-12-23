"use client";
import Image from "next/image";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const TableRubyConversionHistoryHeader = () => {
  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        <TableHead className="table-header !text-left">Mã giao dịch</TableHead>
        <TableHead className="table-header">Mạng</TableHead>
        <TableHead className="table-header">Số lượng cần đổi</TableHead>
        <TableHead className="table-header">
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
        <TableHead className="table-header">Trạng thái</TableHead>
        <TableHead className="table-header">Thời gian</TableHead>
        <TableHead className="table-header !text-right">Xem chi tiết</TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableRubyConversionHistoryHeader;
