"use client";

import { useMemo } from "react";

import { SelectFilter } from "@/components/pages/commons/SelectFilter";
import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import {
  PACKAGE_NAME_LABELS,
  STATUS_CODE,
  STATUS_MESSAGES,
} from "@/constants/message";
import useQueryParams from "@/hooks/useQueryParams";
import { PackageName } from "@/types/store";

const SelectStatusChest = [STATUS_CODE.NOT_OPENED, STATUS_CODE.OPENED];

const DropdownStoreHistory = () => {
  const { queryParams, setQuery } = useQueryParams();
  const statusValue = queryParams.get("status") || STATUS_CODE.PURCHASED;
  const packageValue = queryParams.get("package") || PackageName.MerchantCard;
  const openStatusValue =
    queryParams.get("openStatus") || STATUS_CODE.NOT_OPENED;

  const SelectStatus = useMemo(() => {
    if (
      packageValue === PackageName.Chest ||
      packageValue === PackageName.LuckyChest
    ) {
      return [STATUS_CODE.PURCHASED, STATUS_CODE.PENDING, STATUS_CODE.FAILED];
    }
    return [
      STATUS_CODE.OPENED,
      STATUS_CODE.OPEN_FAILED,
      STATUS_CODE.PURCHASED,
      STATUS_CODE.PURCHASE_FAILED,
      STATUS_CODE.PENDING,
    ];
  }, [packageValue]);

  const statusOptions = SelectStatus.map((status) => ({
    label: STATUS_MESSAGES[status],
    value: status,
  }));
  const packageOptions = [PackageName.MerchantCard, PackageName.LuckyChest].map(
    (option) => ({
      label: PACKAGE_NAME_LABELS[option],
      value: option,
    }),
  );
  const openStatusOptions = SelectStatusChest.map((status) => ({
    label: STATUS_MESSAGES[status],
    value: status,
  }));

  const handleSelectChange = (key: string, value: string) => {
    setQuery(key, value, "offset");
  };

  return (
    <div className="flex flex-col gap-2 md:!flex-row">
      <DatePickerWithRange buttonClassName="h-10" />
      <div className="flex flex-row justify-start gap-2">
        <SelectFilter
          label="Chọn gói"
          items={packageOptions}
          value={packageValue}
          className="h-10 rounded-[4px] lg:w-[190px] lg:text-lg"
          itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
          onChange={(value) => handleSelectChange("package", value)}
        />
        <SelectFilter
          label="Trạng thái"
          items={statusOptions}
          value={statusValue}
          className="h-10 rounded-[4px] lg:w-[190px] lg:text-lg"
          itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
          onChange={(value) => handleSelectChange("status", value)}
        />
      </div>
      {[PackageName.Chest, PackageName.LuckyChest].includes(
        packageValue as PackageName,
      ) && (
        <SelectFilter
          label="Trạng thái rương"
          items={openStatusOptions}
          value={openStatusValue}
          className="h-10 w-full rounded-[4px] lg:max-w-[190px] lg:text-lg"
          itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
          onChange={(value) => handleSelectChange("openStatus", value)}
        />
      )}
    </div>
  );
};

export default DropdownStoreHistory;
