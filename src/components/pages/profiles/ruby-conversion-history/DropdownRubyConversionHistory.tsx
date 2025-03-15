"use client";

import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { STATUS_CODE, STATUS_MESSAGES } from "@/constants/message";

const DropdownRubyConversionHistory = () => {
  const swapRubyHistoryFilterOptions = [
    STATUS_CODE.SUCCESS,
    STATUS_CODE.PENDING,
    STATUS_CODE.FAILED,
  ];

  return (
    <div className="flex w-full flex-col items-center justify-center gap-1 sm:flex-row sm:justify-start">
      <DatePickerWithRange
        className="w-full text-lg sm:w-fit"
        buttonClassName="sm:h-[48px] w-full"
      />
      <Select>
        <SelectTrigger className="justify-between border-2 border-[#6B0E01] bg-[#F4F4ED] text-base text-[#082C66] sm:h-[48px] sm:w-fit md:w-[199px] lg:text-xl">
          <SelectValue placeholder="Trạng thái" />
        </SelectTrigger>
        <SelectContent className="bg-[#F4F4ED] text-[#082C66]">
          {swapRubyHistoryFilterOptions.map((item) => (
            <SelectItem
              key={item}
              value={item}
              className="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              {STATUS_MESSAGES[item]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default DropdownRubyConversionHistory;
