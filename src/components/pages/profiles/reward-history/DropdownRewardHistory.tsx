"use client";

import { useSearchParams } from "next/navigation";

import { SelectFilter } from "@/components/pages/commons/SelectFilter";
import { STATUS_CODE, STATUS_MESSAGES } from "@/constants/message";
import { rewardTypeOptions } from "@/constants/profile";
import { COMMISSION_LEVEL } from "@/types/profile";

const DropdownRewardHistory = () => {
  const searchParams = useSearchParams();
  const floorValue = searchParams.get("floor") ?? undefined;
  const typeValue = searchParams.get("type") ?? undefined;
  const statusValue = searchParams.get("status") ?? undefined;

  const rewardStatusOptions = [
    { value: STATUS_CODE.PENDING, label: STATUS_MESSAGES[STATUS_CODE.PENDING] },
    { value: STATUS_CODE.FAILED, label: STATUS_MESSAGES[STATUS_CODE.FAILED] },
    { value: STATUS_CODE.PAID, label: STATUS_MESSAGES[STATUS_CODE.PAID] },
    {
      value: STATUS_CODE.NOT_PAID,
      label: STATUS_MESSAGES[STATUS_CODE.NOT_PAID],
    },
  ];
  const floorOptions = Object.values(COMMISSION_LEVEL)
    .filter((level) => typeof level === "number")
    .map((level) => {
      return {
        value: String(level),
        label: `F${level}`,
      };
    });

  return (
    <div className="flex w-full flex-wrap gap-1 lg:items-center lg:justify-start">
      <SelectFilter
        label="Tầng"
        items={floorOptions}
        paramKey="floor"
        value={floorValue}
        className="lg:max-w-[120px]"
        itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
      />
      <SelectFilter
        label="Loại"
        items={rewardTypeOptions}
        paramKey="type"
        value={typeValue}
        className="lg:max-w-[170px]"
        itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
      />
      <SelectFilter
        label="Trạng thái"
        items={rewardStatusOptions}
        paramKey="status"
        value={statusValue}
        className="lg:max-w-[170px]"
        itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
      />
    </div>
  );
};

export default DropdownRewardHistory;
