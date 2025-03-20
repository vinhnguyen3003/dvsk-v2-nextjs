"use client";

import { format } from "date-fns";
import Image from "next/image";

import { Label } from "@/components/ui/Label";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { cn } from "@/utils";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";
import { formatCommaAndDotForBalance } from "@/utils/format";

interface BuyPackageItemProps {
  item: IBuyPackagesHistoryResponse;
}

const StoreItemMilitary = ({ item }: BuyPackageItemProps) => {
  const timeFormatted = format(new Date(item.createdAt), DD_MM_YYYY_HH_MM);
  const priceFormatted = formatCommaAndDotForBalance(item.amount);

  return (
    <div className="font-semibold">
      <div className="mt-2 grid grid-cols-3 gap-2 text-[#0D49AA]">
        <Label className="inline-flex items-center gap-1">
          Giá tiền
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="icon"
            width={12}
            height={12}
          />
        </Label>
        <Label className="text-center">Trạng thái</Label>
        <Label className="text-right">Thời gian</Label>
      </div>
      <div className="mt-1 grid grid-cols-3 gap-2">
        <p className="text-sm">{priceFormatted}</p>
        <p className={cn(`text-center text-sm ${getStatusClass(item.status)}`)}>
          {STATUS_MESSAGES[item.status]}
        </p>
        <p className="text-right text-sm">{timeFormatted}</p>
      </div>
    </div>
  );
};

export default StoreItemMilitary;
