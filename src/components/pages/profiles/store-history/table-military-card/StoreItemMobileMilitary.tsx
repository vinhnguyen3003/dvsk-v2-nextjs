"use client";

import Image from "next/image";
import { format } from "date-fns";
import { Label } from "@radix-ui/react-dropdown-menu";
import CopyButton from "@/components/commons/CopyButton";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { getStatusClass } from "@/constants/store";
import { formatCommaAndDotForBalance } from "@/utils/format";

interface BuyPackageItemProps {
  item: IBuyPackagesHistoryResponse;
  index: number;
}

const StoreItemMilitary = ({ item, index }: BuyPackageItemProps) => {
  const timeFormatted = format(new Date(item.createdAt), DD_MM_YYYY_HH_MM);
  const priceFormatted = formatCommaAndDotForBalance(item.metadata.price);
  const itemTranslate = item.name;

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
        <div className="flex items-center">
          <Label>{item.id}  </Label>
          <CopyButton value="copy" />
        </div>
        <Label>{timeFormatted}</Label>
      </div>
      <div className="mt-1 flex items-center justify-between text-[#0D49AA]">
        <Label>Vật phẩm</Label>
        <Label className="inline-flex items-center gap-1">
          Giá tiền
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="icon"
            width={16}
            height={16}
          />
        </Label>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <Label>{itemTranslate}</Label>
        <Label>{priceFormatted}</Label>
      </div>
      <div className="mt-1 flex items-center justify-end text-[#0D49AA]">
        Trạng thái
      </div>
      <div className="mt-1 flex items-center justify-end">
        <Label className={getStatusClass(item.status)}>{item.status}</Label>
      </div>
    </div>
  );
};

export default StoreItemMilitary;
