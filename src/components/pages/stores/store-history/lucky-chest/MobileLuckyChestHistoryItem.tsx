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
}

const MobileLuckyChestHistoryItem = ({ item }: ChestPurchaseItemProps) => {
  const timeFormatted = format(new Date(item.createdAt), DD_MM_YYYY_HH_MM);

  return (
    <div className="font-semibold">
      <div className="flex items-center justify-between text-[#0D49AA]">
        <Label>Thời gian</Label>
        <Label>Số lượng</Label>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <p className="text-sm">{timeFormatted}</p>
        <p className="text-sm">200 WVPC</p>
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

export default MobileLuckyChestHistoryItem;
