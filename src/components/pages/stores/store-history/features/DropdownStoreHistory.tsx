"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";

import { SelectFilter } from "@/components/pages/commons/SelectFilter";
import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import {
  PACKAGE_NAME_LABELS,
  STATUS_CODE,
  STATUS_MESSAGES,
} from "@/constants/message";
import { PackageName } from "@/types/store";

const SelectStatusChest = [STATUS_CODE.OPENED, STATUS_CODE.NOT_OPENED];

const DropdownStoreHistory = () => {
  const searchParams = useSearchParams();
  const statusValue = searchParams.get("status") || STATUS_CODE.PURCHASED;
  const packageValue = searchParams.get("package") || PackageName.MilitaryCard;
  const openStatusValue =
    searchParams.get("openStatus") || STATUS_CODE.NOT_OPENED;

  const SelectStatus = useMemo(() => {
    if (packageValue === PackageName.Chest) {
      return [STATUS_CODE.PENDING, STATUS_CODE.PURCHASED, STATUS_CODE.FAILED];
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
  const packageOptions = Object.values(PackageName).map((option) => ({
    label: PACKAGE_NAME_LABELS[option],
    value: option,
  }));
  const openStatusOptions = SelectStatusChest.map((status) => ({
    label: STATUS_MESSAGES[status],
    value: status,
  }));

  return (
    <div className="flex flex-col gap-2 md:!flex-row">
      <DatePickerWithRange buttonClassName="h-10 bg-[#F4F4ED]" />
      <div className="flex flex-row justify-start gap-2">
        <SelectFilter
          label="Trạng thái"
          items={statusOptions}
          paramKey="status"
          value={statusValue}
          className="h-10 rounded-[4px] lg:w-[190px] lg:text-lg"
          itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
        />
        <SelectFilter
          label="Chọn gói"
          items={packageOptions}
          paramKey="package"
          value={packageValue}
          className="h-10 rounded-[4px] lg:w-[190px] lg:text-lg"
          itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
          isDeleteAllOldParams
        />
      </div>
      {[PackageName.Chest, PackageName.LuckyChest].includes(
        packageValue as PackageName,
      ) && (
        <SelectFilter
          label="Trạng thái rương"
          items={openStatusOptions}
          paramKey="openStatus"
          value={openStatusValue}
          className="h-10 w-full rounded-[4px] lg:max-w-[190px] lg:text-lg"
          itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
        />
      )}
    </div>
  );
};

export default DropdownStoreHistory;
