"use client";

import React, { ChangeEvent } from "react";
import { Input } from "@/components/ui/Input";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";

const RefCodeInput = () => {
  const { setMarketPlaceProps } = useBoundActions();
  const refCodeInp = useAppSelector((state) => state.marketPlace.refCodeInp);
  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    setMarketPlaceProps({
      refCodeInp: e.target.value,
    });
  };

  return (
    <div className="flex flex-1 flex-col gap-1">
      <span className="text-base text-[#000500]">Nhập mã giới thiệu</span>
      <div className="flex h-10 overflow-hidden rounded border border-solid border-[#BF0D0D]">
        <Input
          className="h-full w-2/3 border-none text-[#000500] shadow-none outline-none focus-visible:ring-0 md:text-xl"
          value={refCodeInp}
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
