"use client";

import { useSearchParams } from "next/navigation";
import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import { STATUS_CODE, STATUS_MESSAGES } from "@/constants/message";
import { SelectFilter } from "../../commons/SelectFilter";

const DropdownRubyConversionHistory = () => {
  const searchParams = useSearchParams();
  const statusValue = searchParams.get("status") || STATUS_CODE.EXECUTED;

  const swapRubyHistoryFilterOptions = [
    {
      value: STATUS_CODE.EXECUTED,
      label: STATUS_MESSAGES[STATUS_CODE.EXECUTED],
    },
    {
      value: STATUS_CODE.SCHEDULED,
      label: STATUS_MESSAGES[STATUS_CODE.SCHEDULED],
    },
    {
      value: STATUS_CODE.FAILED,
      label: STATUS_MESSAGES[STATUS_CODE.FAILED],
    },
  ];

  return (
    <div className="flex w-full flex-col justify-center gap-2 sm:flex-row sm:justify-start lg:items-center">
      <DatePickerWithRange buttonClassName="h-10" />
      <SelectFilter
        label="Trạng thái"
        items={swapRubyHistoryFilterOptions}
        paramKey="status"
        value={statusValue}
        className="h-10 flex-grow-0 rounded-[4px] lg:w-[190px] lg:text-lg"
        itemsClassName="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
      />
    </div>
  );
};

export default DropdownRubyConversionHistory;
