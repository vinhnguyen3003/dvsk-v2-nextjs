"use client";

import Image from "next/image";
import { format } from "date-fns";
import { Label } from "@radix-ui/react-dropdown-menu";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { formatCommaAndDotForBalance } from "@/utils/format";
import { getStatusClass } from "@/constants/profile";
import { STATUS_MESSAGES } from "@/constants/message";

interface BuyPackageItemProps {
  item: IBuyPackagesHistoryResponse;
  index: number;
}

const StoreItemMilitary = ({ item, index }: BuyPackageItemProps) => {
  const timeFormatted = format(new Date(item.createdAt), DD_MM_YYYY_HH_MM);
  const priceFormatted = formatCommaAndDotForBalance(item.metadata.price);

  return (
    <div className="space-y-4 font-semibold">
      {index !== 0 && (
        <div className="flex justify-center py-4">
          <hr className="w-[90%] border-b border-solid border-[#879799]" />
        </div>
      )}
      <div className="mt-2 flex items-center justify-between text-[#0D49AA]">
        <Label>Thời gian</Label>
        <Label>Vật phẩm</Label>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <Label>{timeFormatted}</Label>
        <Label>Thẻ quân hưởng</Label>
      </div>
      <div className="mt-1 flex items-center justify-between text-[#0D49AA]">
        <Label className="inline-flex items-center gap-1">
          Giá tiền
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="icon"
            width={16}
            height={16}
          />
        </Label>
        <Label>Trạng thái</Label>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <Label>{priceFormatted}</Label>
        <Label className={getStatusClass(item.status)}>
          {STATUS_MESSAGES[item.status]}
        </Label>
      </div>
    </div>
  );
};

export default StoreItemMilitary;
