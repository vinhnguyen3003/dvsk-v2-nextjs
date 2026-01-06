"use client";
import Image from "next/image";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const TableRewardHistoryHeader = () => {
  return (
    <TableHeader className="bg-[#E7EBEB] text-[#0D49AA]">
      <TableRow>
        <TableHead className="table-header !text-left">Người trả</TableHead>
        <TableHead className="table-header">Cấp độ</TableHead>
        <TableHead className="table-header">Hoa hồng</TableHead>
        <TableHead className="table-header">
          <span className="inline-flex items-center gap-1">
            Số lượng
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
              alt="icon"
              width={12}
              height={12}
            />
          </span>
        </TableHead>
        <TableHead className="table-header">Loại</TableHead>
        <TableHead className="table-header">Trạng thái</TableHead>
        <TableHead className="table-header !text-right">Thời gian</TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableRewardHistoryHeader;
