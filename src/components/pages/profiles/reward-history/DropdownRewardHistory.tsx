"use client";

import { useSearchParams } from "next/navigation";

import { SelectFilter } from "@/components/pages/commons/SelectFilter";
import { STATUS_CODE, STATUS_MESSAGES } from "@/constants/message";
import { rewardTypeOptions } from "@/constants/profile";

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

  return (
    <div className="flex w-full flex-wrap gap-1 lg:items-center lg:justify-start">
      <SelectFilter
        label="Tầng"
        items={Array.from({ length: 5 }, (_, i) => ({
          value: `levelF${i + 1}`,
          label: `F${i + 1}`,
        }))}
        paramKey="floor"
        value={floorValue}
        className="lg:max-w-[120px]"
      />
      <SelectFilter
        label="Loại"
        items={rewardTypeOptions}
        paramKey="type"
        value={typeValue}
        className="lg:max-w-[170px]"
      />
      <SelectFilter
        label="Trạng thái"
        // This is a dummy data, you can replace it with your own data
        items={rewardStatusOptions}
        paramKey="status"
        value={statusValue}
        className="lg:max-w-[120px]"
      />
    </div>
  );
};

export default DropdownRewardHistory;
