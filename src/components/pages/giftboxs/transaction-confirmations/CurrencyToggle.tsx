import React from "react";
import { cn } from "@/utils";

const CurrencyToggle = () => {
  return (
    <div className="inline-flex h-8 w-[140px] cursor-pointer rounded-2xl bg-[#6B0E01] p-[2px] md:h-10 md:w-[160px]">
      <div
        className={cn(
          "flex h-full flex-1 items-center justify-center rounded-2xl text-sm font-bold text-[#D9DFE0] md:text-base",
          "bg-[#DCA72A] text-[#6B0E01]",
        )}
      >
        USDT
      </div>
      <div
        className={cn(
          "flex h-full flex-1 items-center justify-center rounded-2xl text-sm font-bold text-[#D9DFE0] md:text-base",
        )}
      >
        WVPC
      </div>
    </div>
  );
};

export default CurrencyToggle;
