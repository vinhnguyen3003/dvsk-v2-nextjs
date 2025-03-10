"use client";

import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";

const DropdownPurchaseHistory = () => {
  return (
    <div className="flex w-full flex-col gap-4 lg:flex lg:flex-row lg:items-center lg:justify-start">
      <DatePickerWithRange
        className="text-base lg:text-lg"
        buttonClassName="h-[48px]"
      />

      <div className="flex gap-2">
        <Select>
          <SelectTrigger className="h-[48px] w-auto flex-grow border border-[#6B0E01] bg-[#F4F4ED] text-lg text-[#082C66]">
            <SelectValue placeholder="Trạng thái" />
          </SelectTrigger>
          <SelectContent className="bg-[#F4F4ED] text-[#A2AFB1]">
            <SelectItem
              value="success"
              className="text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              Đã nhận
            </SelectItem>
            <SelectItem
              value="waitting"
              className="text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              Đang chờ
            </SelectItem>
            <SelectItem
              value="failed"
              className="text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              Thất bại
            </SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="h-[48px] w-auto flex-grow border border-[#6B0E01] bg-[#F4F4ED] text-lg text-[#082C66]">
            <SelectValue placeholder="Vật phẩm" />
          </SelectTrigger>
          <SelectContent className="bg-[#F4F4ED] text-[#A2AFB1]">
            <SelectItem
              value="MilitaryCard"
              className="text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              Thẻ quân hưởng
            </SelectItem>
            <SelectItem
              value="BusinessCard"
              className="text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              Thẻ thương nhân
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default DropdownPurchaseHistory;
