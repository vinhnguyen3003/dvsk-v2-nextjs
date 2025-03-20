"use client";

import { format } from "date-fns";

import { Label } from "@/components/ui/Label";
import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { cn } from "@/utils";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";

interface BuyPackageItemProps {
  item: IBuyPackagesHistoryResponse;
}

const StoreItemMobileMerchant = ({ item }: BuyPackageItemProps) => {
  const timeFormatted = format(new Date(item.createdAt), DD_MM_YYYY_HH_MM);

  return (
    <div className="font-semibold">
      <div className="mt-2 flex items-center justify-between text-[#0D49AA]">
        <Label>Thời gian</Label>
        <Label>Thẻ thương nhân</Label>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <p className="text-sm">{timeFormatted}</p>
        <p className={cn("text-sm", getStatusClass(item.status))}>
          {STATUS_MESSAGES[item.status]}
        </p>
      </div>
    </div>
  );
};

export default StoreItemMobileMerchant;
