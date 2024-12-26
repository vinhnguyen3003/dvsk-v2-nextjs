"use client";

import React from "react";
import { Input } from "@/components/ui/Input";

const RefCodeInput = () => {
  const handleChangeInput = () => {};

  return (
    <div className="flex flex-1 flex-col gap-1">
      <span className="text-base text-[#000500]">Nhập mã giới thiệu</span>
      <div className="flex h-10 overflow-hidden rounded border border-solid border-[#BF0D0D]">
        <Input
          type="number"
          className="h-full w-2/3 border-none text-[#000500] shadow-none outline-none focus-visible:ring-0 md:text-xl"
          min={0}
          onWheel={(e) => (e.target as HTMLElement).blur()}
          value=""
          onChange={handleChangeInput}
        />
        <div className="flex h-full w-1/3 min-w-fit cursor-pointer items-center justify-center bg-[#BF0D0D] px-2 text-base text-whiteBase hover:opacity-80">
          Xác nhận
        </div>
      </div>
    </div>
  );
};

export default RefCodeInput;
