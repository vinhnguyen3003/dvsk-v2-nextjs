"use client";

import Image from "next/image";

import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const TableBranchManagementHeader = () => {
  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        <TableHead className="table-header">Tầng</TableHead>
        <TableHead className="table-header">ID Cấp dưới</TableHead>
        <TableHead className="table-header inline-flex items-center justify-center gap-1">
          Ruby
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="ruby"
            width={16}
            height={16}
          />
        </TableHead>
        <TableHead className="table-header">Xem chi tiết</TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableBranchManagementHeader;
