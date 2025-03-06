"use client";

import { DatePickerWithRange } from "@/components/ui/DatePickerRange";
import Image from "next/image";
import SearchTool from "./features/SearchTool";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const DropdownBranchManagement = () => {
  return (
    <div className="flex w-full flex-col justify-between xl:h-[48px] xl:flex-row">
      <div className="mx-4 flex flex-row">
        <Select>
          <SelectTrigger className="h-[48px] w-2/5 border-2 border-[#000500] bg-[#E7EBEB] xl:w-[199px]">
            <SelectValue placeholder="Nhánh Dogbiker" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Dogbiker">Nhánh Dogbiker</SelectItem>
            <SelectItem value="branch2">Chi nhánh 2</SelectItem>
          </SelectContent>
        </Select>

        <div className="ml-[4%] flex h-[48px] w-[56%] items-center justify-center rounded-md border border-solid border-[#000500] bg-[#E7EBEB] xl:ml-[20px] xl:w-[206px]">
          Tổng số thành viên: 11
        </div>
      </div>
      <div className="mx-4 mt-2 flex flex-row xl:mt-0">
        <div className="flex h-[48px] w-2/5 items-center justify-center rounded-md border border-solid border-[#000500] bg-[#E7EBEB] xl:w-[181px]">
          Doanh số: 7689 &ensp;
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="icon"
            width={16}
            height={16}
          />
        </div>
        <DatePickerWithRange
          className="ml-[4%] xl:ml-[20px] xl:w-[250px]"
          buttonClassName="h-[48px]"
        />
      </div>
      <SearchTool />
    </div>
  );
};

export default DropdownBranchManagement;
