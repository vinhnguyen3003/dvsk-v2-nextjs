"use client";

import React from "react";
import { Input } from "@/components/ui/Input";

const TrxHashInput = () => {
  const handleChangeInput = () => {};

  return (
    <div className="flex flex-col gap-2">
      <span className="text-base text-[#000500]">Mã giao dịch:</span>
      <Input
        placeholder=""
        type="number"
        className="h-10 border border-solid border-[#BF0D0D] text-[#000500] shadow-none focus-visible:ring-0 md:text-xl"
        min={0}
        onWheel={(e) => (e.target as HTMLElement).blur()}
        value=""
        onChange={handleChangeInput}
      />
    </div>
  );
};

export default TrxHashInput;
