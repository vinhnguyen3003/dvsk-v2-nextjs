"use client";

import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";

const DropdownRubyConversionHistory = () => {
  return (
    <div className="flex flex-row">
      <DatePickerWithRange
        className="text-lg md:ml-[20px] md:w-[250px]"
        buttonClassName=""
      />
      <Select>
        <SelectTrigger className="ml-4 h-[48px] border-2 border-[#6B0E01] bg-[#F4F4ED] text-xl text-[#082C66] md:w-[199px]">
          <SelectValue placeholder="Trạng thái" />
        </SelectTrigger>
        <SelectContent className="bg-[#F4F4ED] text-[#082C66]">
          <SelectItem value="success">
            <div>Đã nhận</div>
          </SelectItem>
          <SelectItem value="waitting">
            <div>Đang chờ</div>
          </SelectItem>
          <SelectItem value="failed">
            <div>Thất bại</div>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};

export default DropdownRubyConversionHistory;
