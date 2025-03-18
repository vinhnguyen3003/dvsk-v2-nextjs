"use client";

import { Label } from "@radix-ui/react-dropdown-menu";
import { format } from "date-fns";
import { IChestPurchaseHistoryResponse } from "@/types/store";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";
import { getStatusClass } from "@/constants/profile";
import { STATUS_MESSAGES } from "@/constants/message";
import { ITEMBOX_OPEN_STATUS } from "./BodyItemChestTable";

interface ChestPurchaseItemProps {
  item: IChestPurchaseHistoryResponse;
  index: number;
}

const StoreItemMobileChest = ({ item, index }: ChestPurchaseItemProps) => {
  const timeFormatted = format(new Date(item.createdAt), DD_MM_YYYY_HH_MM);
  let openStatusContent: string;

  if (
    item.openStatus === ITEMBOX_OPEN_STATUS.NOT_OPENED ||
    item.openStatus === ITEMBOX_OPEN_STATUS.OPENED
  ) {
    openStatusContent = STATUS_MESSAGES[item.openStatus];
  } else {
    openStatusContent = "--";
  }

  return (
    <div className="space-y-4 font-semibold">
      {index !== 0 && (
        <div className="flex justify-center py-4">
          <hr className="w-[90%] border-b border-solid border-[#879799]" />
        </div>
      )}
      <div className="mt-2 flex items-center justify-between text-[#0D49AA]">
        <Label>Mã giao dịch</Label>
        <Label>Thời gian</Label>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <Label>{item.id}</Label>
        <Label>{timeFormatted}</Label>
      </div>
      <div className="mt-1 flex items-center justify-between text-[#0D49AA]">
        <Label>Trạng thái</Label>
        <Label>Tình trạng rương</Label>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <Label className={getStatusClass(item.status)}>
          {STATUS_MESSAGES[item.status]}
        </Label>
        <Label className={getStatusClass(item.openStatus)}>
          {openStatusContent}
        </Label>
      </div>
    </div>
  );
};

export default StoreItemMobileChest;
