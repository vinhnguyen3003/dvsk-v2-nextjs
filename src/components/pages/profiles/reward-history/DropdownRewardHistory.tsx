"use client";

import Image from "next/image";
import SearchTool from "./features/SearchTool";
import { Button } from "@/components/ui/Button";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";

const DropdownBranchManagement = () => {
  return (
    <div className="flex w-full flex-col gap-4 md:flex md:flex-row md:flex-wrap md:items-center md:justify-center">
      <Button className="relative h-[48px] w-full rounded-2xl border border-solid border-[#E5BA54] bg-[#6B0E01] px-4 shadow-[0_0_10px_0_#FDCB5A66] md:w-[190px] md:px-6 lg:px-12">
        <div className="absolute h-full w-full overflow-hidden rounded-2xl shadow-[0_0_10px_0_#FDCB5A]">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/bg-button-receive-ruby.png`}
            alt="button-bg"
            fill
            className="object-cover"
          />
        </div>
        <div className="inline-flex items-center justify-center gap-2">
          <p className="profile-text-color text-base font-bold md:text-xl lg:text-xl">
            Thưởng tân binh
          </p>
        </div>
      </Button>
      <DatePickerWithRange
        className="w-full text-base md:w-auto md:text-lg"
        buttonClassName="h-[48px]"
      />
      <div className="flex gap-2">
        <Select>
          <SelectTrigger className="h-[48px] w-1/5 flex-grow border-2 border-[#6B0E01] bg-[#F4F4ED] text-[#082C66] md:w-[104px]">
            <SelectValue placeholder="Tầng" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="LevelF1">F1</SelectItem>
            <SelectItem value="LevelF2">F2</SelectItem>
            <SelectItem value="LevelF3">F3</SelectItem>
            <SelectItem value="LevelF4">F4</SelectItem>
            <SelectItem value="LevelF5">F5</SelectItem>
            <SelectItem value="LevelF6">F6</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="h-[48px] w-1/4 flex-grow border-2 border-[#6B0E01] bg-[#F4F4ED] text-[#082C66] md:w-[149px]">
            <SelectValue placeholder="Hoa Hồng" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="commission8%">8%</SelectItem>
            <SelectItem value="commission5%">5%</SelectItem>
            <SelectItem value="commission3%">3%</SelectItem>
            <SelectItem value="commission1%">1%</SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="h-[48px] w-1/4 flex-grow border-2 border-[#6B0E01] bg-[#F4F4ED] text-[#082C66] sm:w-[100px]">
            <SelectValue placeholder="Loại" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="typeCommission">Thưởng hoa hồng</SelectItem>
            <SelectItem value="typeBuyChest">Mua Rương</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="w-4/5">
        <SearchTool />
      </div>
    </div>
  );
};

export default DropdownBranchManagement;
