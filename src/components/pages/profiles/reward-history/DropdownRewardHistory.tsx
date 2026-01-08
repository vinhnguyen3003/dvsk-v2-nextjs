"use client";

import { SelectFilter } from "@/components/pages/commons/SelectFilter";
import { STATUS_CODE, STATUS_MESSAGES } from "@/constants/message";
import { rewardTypeOptions } from "@/constants/profile";
import useQueryParams from "@/hooks/useQueryParams";
import { COMMISSION_LEVEL, COMMISSION_REWARD_TYPE } from "@/types/profile";

const DropdownRewardHistory = () => {
  const { queryParams, setQuery } = useQueryParams();
  const floorValue = queryParams.get("floor") ?? undefined;
  const typeValue = queryParams.get("type") ?? undefined;
  const statusValue = queryParams.get("status") ?? undefined;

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

  const handleSelectChange = (key: string, value: string) => {
    if (key === "type") {
      setQuery(key, value, ["offset", "floor"]);
      return;
    }
    setQuery(key, value, "offset");
  };

  return (
    <div className="flex w-full flex-wrap gap-2 lg:items-center lg:justify-start">
      <SelectFilter
        label="Loại"
        items={rewardTypeOptions}
        value={typeValue}
        className="lg:max-w-[170px]"
        itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
        onChange={(value) => handleSelectChange("type", value)}
      />
      {typeValue === COMMISSION_REWARD_TYPE.ROOKIE && (
        <SelectFilter
          label="Tầng"
          items={floorOptions}
          value={floorValue}
          className="lg:max-w-[120px]"
          itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
          onChange={(value) => handleSelectChange("floor", value)}
        />
      )}
      <SelectFilter
        label="Trạng thái"
        items={rewardStatusOptions}
        value={statusValue}
        className="lg:max-w-[170px]"
        itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
        onChange={(value) => handleSelectChange("status", value)}
      />
    </div>
  );
};

export default DropdownRewardHistory;
