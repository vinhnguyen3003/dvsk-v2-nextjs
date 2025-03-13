import React from "react";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const TableHistoryOfBlessingHeader = () => {
  return (
    <TableHeader>
      <TableRow className="bg-[#E7EBEB]">
        <TableHead className="p-4 text-center text-lg font-bold text-[#0D49AA]">
          Thời gian
        </TableHead>
        <TableHead className="p-4 text-center text-lg font-bold text-[#0D49AA]">
          <span className="inline-flex items-center gap-1">
            Số lượng &ensp;
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
              alt="icon"
              width={16}
              height={16}
            />
          </span>
        </TableHead>
      </TableRow>
    </TableHeader>
  );
};

export default TableHistoryOfBlessingHeader;
