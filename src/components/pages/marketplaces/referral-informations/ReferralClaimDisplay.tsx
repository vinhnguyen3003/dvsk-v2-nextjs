"use client";

import React, { useMemo } from "react";
import { useAppSelector } from "@/hooks/store";
import { formatCommaAndDotForBalance } from "@/utils/format";

const ReferralClaimDisplay = () => {
  const myReferralReward = useAppSelector(
    (state) => state.marketPlace.myReferralReward,
  );

  const formatedRefReward = useMemo(() => {
    if (!myReferralReward) return 0;
    return formatCommaAndDotForBalance(myReferralReward);
  }, [myReferralReward]);

  return (
    <div className="flex flex-col gap-1">
      <span className="text-base text-[#000500]">
        Hoa hồng được nhận thưởng
      </span>
      <div className="flex h-10 items-center justify-between rounded-md border border-solid border-[#BF0D0D] px-3 text-xl text-[#6B0E01]">
        <span>{formatedRefReward}</span>
        <span>WVPC</span>
      </div>
    </div>
  );
};

export default ReferralClaimDisplay;
