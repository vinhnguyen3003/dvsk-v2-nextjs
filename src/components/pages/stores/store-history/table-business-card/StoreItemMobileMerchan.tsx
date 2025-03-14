"use client";

import { Label } from "@radix-ui/react-dropdown-menu";
import { format } from "date-fns";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";
import { getStatusClass } from "@/constants/profile";
import { STATUS_MESSAGES } from "@/constants/message";

interface BuyPackageItemProps {
  item: IBuyPackagesHistoryResponse;
  index: number;
}

const StoreItemMobileMerchan = ({ item, index }: BuyPackageItemProps) => {
  const timeFormatted = format(new Date(item.createdAt), DD_MM_YYYY_HH_MM);

  return (
    <div className="space-y-4 font-semibold">
      {index !== 0 && (
        <div className="flex justify-center py-4">
          <hr className="w-[90%] border-b border-solid border-[#879799]" />
        </div>
      )}
      <div className="mt-2 flex items-center justify-between text-[#0D49AA]">
        <Label>Vật phẩm</Label>
        <Label>Thời gian</Label>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <Label>{timeFormatted}</Label>
        <Label>Thẻ thương nhân</Label>
      </div>
      <div className="mt-1 flex items-center justify-end text-[#0D49AA]">
        <Label className="inline-flex items-center gap-1">Trạng thái</Label>
      </div>
      <div className="mt-1 flex items-center justify-end">
        <Label className={getStatusClass(item.status)}>
          {" "}
          {STATUS_MESSAGES[item.status]}
        </Label>
      </div>
    </div>
  );
};

export default StoreItemMobileMerchan;
