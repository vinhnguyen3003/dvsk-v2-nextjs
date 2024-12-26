"use client";

import React from "react";
import { ArrowRightLeft } from "lucide-react";
import { Input } from "@/components/ui/Input";

const SwapActionBox = () => {
  const handleChangeInput = () => {};

  return (
    <div className="flex w-full flex-col items-center gap-3 md:flex-row">
      <div className="w-full rounded-md bg-[#E7EBEB] p-4 md:flex-1">
        <span className="text-xl font-bold text-[#A63B2C]">USDT</span>
        <Input
          placeholder="0.00"
          type="number"
          className="mt-4 border-none pl-0 text-[#000500] shadow-none outline-none focus-visible:ring-0 md:text-xl"
          min={0}
          onWheel={(e) => (e.target as HTMLElement).blur()}
          value=""
          onChange={handleChangeInput}
        />
      </div>
      <span className="cursor-pointer">
        <ArrowRightLeft />
      </span>
      <div className="w-full rounded-md bg-[#E7EBEB] p-4 md:flex-1">
        <span className="text-xl font-bold text-[#A63B2C]">WVPC</span>
        <Input
          placeholder="0.00"
          type="number"
          className="mt-4 border-none pl-0 text-[#000500] shadow-none outline-none focus-visible:ring-0 md:text-xl"
          min={0}
          onWheel={(e) => (e.target as HTMLElement).blur()}
          value=""
          onChange={handleChangeInput}
        />
      </div>
    </div>
  );
};

export default SwapActionBox;
