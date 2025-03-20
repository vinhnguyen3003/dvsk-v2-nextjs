"use client";

import { format } from "date-fns";

import { Label } from "@/components/ui/Label";
import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";

interface BuyPackageItemProps {
  item: IBuyPackagesHistoryResponse;
  index: number;
}

const StoreItemMobileMerchant = ({ item, index }: BuyPackageItemProps) => {
  const timeFormatted = format(new Date(item.createdAt), DD_MM_YYYY_HH_MM);

  return (
    <div className="space-y-4 font-semibold">
      {index !== 0 && (
        <div className="flex justify-center py-4">
          <hr className="w-[90%] border-b border-solid border-[#879799]" />
        </div>
      )}
      <div className="mt-2 flex items-center justify-between text-[#0D49AA]">
        <Label>Thời gian</Label>
        <Label>Thẻ thương nhân</Label>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <Label>{timeFormatted}</Label>
        <Label className={getStatusClass(item.status)}>
          {STATUS_MESSAGES[item.status]}
        </Label>
      </div>
    </div>
  );
};

export default StoreItemMobileMerchant;
