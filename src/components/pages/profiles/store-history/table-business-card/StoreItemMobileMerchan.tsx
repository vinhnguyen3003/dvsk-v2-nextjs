"use client";

import CopyButton from "@/components/commons/CopyButton";
import { getStatusClass } from "@/constants/store";
import { IBuyPackagesHistoryResponse } from "@/types/store";
import { DD_MM_YYYY_HH_MM } from "@/utils/datetime";
import { Label } from "@radix-ui/react-dropdown-menu";
import { format } from "date-fns";

interface BuyPackageItemProps {
  item: IBuyPackagesHistoryResponse;
  index: number;
}

const StoreItemMobileMerchan = ({ item, index }: BuyPackageItemProps) => {
  const timeFormatted = format(new Date(item.createdAt), DD_MM_YYYY_HH_MM);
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
        <Label className="inline-flex items-center gap-1">Trạng thái</Label>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <Label>{itemTranslate}</Label>
        <Label className={getStatusClass(item.status)}>{item.status}</Label>
      </div>
      <div className="mt-1 flex items-center justify-end text-[#0D49AA]"></div>
    </div>
  );
};

export default StoreItemMobileMerchan;
