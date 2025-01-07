"use client";

import React from "react";
import CopyButton from "@/components/commons/CopyButton";
import { useAppSelector } from "@/hooks/store";

const YourRefCodeDisplay = () => {
  const myReferralInfo = useAppSelector(
    (state) => state.marketPlace.myReferralInfo,
  );

  return (
    <div className="flex flex-1 flex-col gap-1">
      <span className="text-base text-[#000500]">Mã giới thiệu của bạn</span>
      <div className="flex h-10 items-center justify-between rounded-md border border-solid border-[#BF0D0D] px-3">
        <span className="text-xl text-[#6B0E01]">{myReferralInfo?.code}</span>
        <CopyButton value={myReferralInfo?.code} />
      </div>
    </div>
  );
};

export default YourRefCodeDisplay;
