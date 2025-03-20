"use client";

import { format } from "date-fns";

import { Label } from "@/components/ui/Label";
import { EMPTY_DISPLAY_PATTERN } from "@/constants/commons";
import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import { IChestPurchaseHistoryResponse } from "@/types/store";
import { cn } from "@/utils";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";

interface ChestPurchaseItemProps {
  item: IChestPurchaseHistoryResponse;
  index: number;
}

const StoreItemMobileChest = ({ item, index }: ChestPurchaseItemProps) => {
  const timeFormatted = format(new Date(item.createdAt), DD_MM_YYYY_HH_MM);

  return (
    <div className="font-semibold">
      {index !== 0 && (
        <div className="flex justify-center py-4">
          <hr className="w-[90%] border-b border-solid border-[#879799]" />
        </div>
      )}
      <div className="flex items-center justify-between text-[#0D49AA]">
        <Label>Thời gian</Label>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <p className="text-sm">{timeFormatted}</p>
      </div>
      <div className="mt-4 flex items-center justify-between text-[#0D49AA]">
        <Label>Trạng thái</Label>
        <Label>Tình trạng rương</Label>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <p className={cn("text-sm", getStatusClass(item.status))}>
          {STATUS_MESSAGES[item.status]}
        </p>
        <p className={cn("text-sm", getStatusClass(item.openStatus))}>
          {item.openStatus
            ? STATUS_MESSAGES[item.openStatus]
            : EMPTY_DISPLAY_PATTERN}
        </p>
      </div>
    </div>
  );
};

export default StoreItemMobileChest;
