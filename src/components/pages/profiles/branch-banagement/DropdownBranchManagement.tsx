"use client";

import { Search } from "lucide-react";
import Image from "next/image";

import { Input } from "@/components/ui/Input";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import CopyButton from "@/components/commons/CopyButton";
import { formatTrxId } from "@/utils/format";

const DropdownBranchManagement = () => {
  const userId = formatTrxId("0x3a2b5c7f8e12312312321", 4);
  const totalMembers = 11;
  const revenue = 7689;

  return (
    <div className="flex w-full flex-col justify-between gap-2 xl:h-12 xl:flex-row">
      <div className="flex h-12 w-full shrink-0 items-center justify-center gap-1 rounded-md border border-solid border-[#000500] bg-gradient-radial-to-middle from-[#C35242B2] to-[#560B01] xl:w-[206px]">
        <h4 className="profile-text-color text-center text-base font-semibold lg:text-xl">
          F0: {userId}
        </h4>
        <CopyButton
          value="0x3a2b5c7f8e12312312321"
          className="text-whiteBase"
        />
      </div>
      <div className="flex flex-row gap-2">
        <div className="flex h-12 w-1/2 items-center justify-center rounded-md border border-solid border-[#000500] bg-[#E7EBEB] xl:w-[206px]">
          Tổng số thành viên: {totalMembers}
        </div>

        <div className="flex h-12 w-1/2 items-center justify-center rounded-md border border-solid border-[#000500] bg-[#E7EBEB] xl:w-[181px]">
          Doanh số: {revenue} &ensp;
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="icon"
            width={16}
            height={16}
          />
        </div>
      </div>
      <Input
        placeholder="Tìm kiếm"
        className="h-12 w-full rounded border border-solid border-[#6B0E01] bg-whiteBase placeholder:text-lg placeholder:text-[#082C66] md:text-lg"
        startIcon={Search}
      />
    </div>
  );
};

export default DropdownBranchManagement;
