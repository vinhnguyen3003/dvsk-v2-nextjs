"use client";

import Image from "next/image";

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
      <div className="flex flex-row">
        <div className="flex h-[48px] w-1/2 items-center justify-center rounded-md border border-solid border-[#000500] bg-[#E7EBEB] xl:w-[181px]">
          Doanh số: 7689 &ensp;
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="icon"
            width={16}
            height={16}
          />
        </div>

        <div className="mx-2 flex h-[48px] w-1/2 items-center justify-center rounded-md border border-solid border-[#000500] bg-[#E7EBEB] xl:ml-[20px] xl:w-[206px]">
          Tổng số thành viên: 11
        </div>
      </div>
      <div className="flex flex-row xl:mt-0">
        <Select>
          <SelectTrigger className="h-[48px] w-1/2 border-2 border-[#000500] bg-[#E7EBEB] xl:mx-4 xl:w-[199px]">
            <SelectValue placeholder="Nhánh Dogbiker" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem
              value="Dogbiker"
              className="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              Nhánh Dogbiker
            </SelectItem>
            <SelectItem
              value="branch2"
              className="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              Chi nhánh 2
            </SelectItem>
          </SelectContent>
        </Select>
        <Select>
          <SelectTrigger className="mx-2 h-[48px] w-1/2 border-2 border-[#000500] bg-[#E7EBEB] xl:w-[199px]">
            <SelectValue placeholder="Nhánh Dogbiker" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem
              value="Dogbiker"
              className="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              Nhánh Dogbiker
            </SelectItem>
            <SelectItem
              value="branch2"
              className="justify-between text-lg hover:bg-[#400801] hover:text-[#F4F4ED]"
            >
              Chi nhánh 2
            </SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};

export default DropdownBranchManagement;
