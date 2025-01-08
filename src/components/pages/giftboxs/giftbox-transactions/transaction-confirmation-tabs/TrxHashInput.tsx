"use client";

import React, { ChangeEvent } from "react";
import { Input } from "@/components/ui/Input";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";

const TrxHashInput = () => {
  const { setGiftboxProps } = useBoundActions();
  const giftboxHashInput = useAppSelector(
    (state) => state.giftbox.giftboxHashInput,
  );
  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    setGiftboxProps({
      giftboxHashInput: e.target.value,
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-base text-[#000500]">Mã giao dịch:</span>
      <Input
        className="h-10 border border-solid border-[#BF0D0D] text-[#6B0E01] shadow-none focus-visible:ring-0 md:text-xl"
        value={giftboxHashInput}
        onChange={handleChangeInput}
      />
    </div>
  );
};

export default TrxHashInput;
