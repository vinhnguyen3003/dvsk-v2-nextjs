"use client";

import React, { ChangeEvent, KeyboardEvent } from "react";
import { Input } from "@/components/ui/Input";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";
import { isNumberAndDot } from "@/utils";
import { formatDecimalNumber } from "@/utils/format";

const GiftCodeInput = () => {
  const { setGiftboxProps } = useBoundActions();
  const giftboxNoInput = useAppSelector(
    (state) => state.giftbox.giftboxNoInput,
  );
  const giftboxList = useAppSelector((state) => state.giftbox.giftboxList);
  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    setGiftboxProps({
      giftboxNoInput: Number(e.target.value) > 0 ? e.target.value : "",
    });
  };

  const handleBlurInput = () => {
    const validatedValue = isNumberAndDot(giftboxNoInput)
      ? String(formatDecimalNumber(giftboxNoInput, 0))
      : "";

    setGiftboxProps({
      giftboxNoInput:
        Number(validatedValue) > giftboxList.length
          ? String(giftboxList.length)
          : validatedValue,
    });
  };

  const handlePreventKey = (e: KeyboardEvent<HTMLInputElement>) => {
    if (["+", "-", "."].includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-base text-[#000500]">Hộp quà số:</span>
      <Input
        placeholder=""
        type="number"
        className="h-10 border border-solid border-[#BF0D0D] text-[#6B0E01] shadow-none focus-visible:ring-0 md:text-xl"
        min={1}
        onWheel={(e) => (e.target as HTMLElement).blur()}
        value={giftboxNoInput}
        onChange={handleChangeInput}
        onBlur={handleBlurInput}
        onKeyDown={handlePreventKey}
      />
    </div>
  );
};

export default GiftCodeInput;
