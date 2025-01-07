"use client";

import React, { useState } from "react";
import { ChevronsRight } from "lucide-react";
import { signMessage } from "@wagmi/core";
import { useReCaptcha } from "next-recaptcha-v3";
import { Button } from "@/components/ui/Button";
import { useAppSelector } from "@/hooks/store";
import { isProduction } from "@/constants/commons";
import { claimMyReferralReward } from "@/apis/marketPlace.api";
import { config } from "@/wagmi/config";
import { genClaimRefRewardSign } from "@/utils/signature";
import { toast } from "@/hooks/useToast";

const ReferralClaimBtns = () => {
  const account = "0x5976f44a317cA866420B2d6B715C7390DD41D1a9";
  const [isClaimLoading, setIsClaimLoading] = useState(false);
  const { executeRecaptcha, loaded } = useReCaptcha();
  const myReferralReward = useAppSelector(
    (state) => state.marketPlace.myReferralReward,
  );

  const handleClaim = async () => {
    if (!myReferralReward || !account || !loaded) return;

    setIsClaimLoading(true);
    try {
      const signature = await signMessage(config, {
        account,
        message: genClaimRefRewardSign(account),
      });
      const token = await executeRecaptcha("form_submit");

      const data = await claimMyReferralReward({
        signature,
        token,
        userAddress: account,
      });

      if (data.success) {
        toast({
          status: "success",
          description: "Nhận thưởng thành công",
        });
      } else {
        toast({
          status: "error",
          description: "Nhận thưởng thất bại",
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
    setIsClaimLoading(false);
  };

  return (
    <div className="flex w-full flex-col gap-2 md:flex-row md:gap-4">
      <Button
        onClick={handleClaim}
        variant="primary"
        size="auto"
        className="w-full select-none md:flex-1"
        disabled={!myReferralReward}
        loading={isClaimLoading}
      >
        Nhận thưởng
      </Button>
      <Button variant="outline" size="auto" className="w-full md:flex-1">
        Xem lịch sử
        <ChevronsRight width={24} height={24} />
      </Button>
    </div>
  );
};

export default ReferralClaimBtns;
