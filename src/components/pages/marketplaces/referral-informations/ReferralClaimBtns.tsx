"use client";
import { useRouter } from "next/navigation";

import React, { useState } from "react";
import { ChevronsRight } from "lucide-react";
import { useAccount } from "wagmi";
import { signMessage } from "@wagmi/core";
import { useReCaptcha } from "next-recaptcha-v3";
import { Button } from "@/components/ui/Button";
import { useAppSelector } from "@/hooks/store";
import { isProduction } from "@/constants/commons";
import { claimMyReferralReward } from "@/apis/marketPlace.api";
import { config } from "@/wagmi/config";
import { genClaimRefRewardSign } from "@/utils/signature";
import { toast } from "@/hooks/useToast";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";

const ReferralClaimBtns = () => {
  const { push } = useRouter();
  const { address } = useAccount();
  const [isClaimLoading, setIsClaimLoading] = useState(false);
  const { executeRecaptcha, loaded } = useReCaptcha();
  const myReferralReward = useAppSelector(
    (state) => state.marketPlace.myReferralReward,
  );

  const handleClaim = async () => {
    if (!myReferralReward || !address || !loaded) return;

    setIsClaimLoading(true);
    try {
      const signature = await signMessage(config, {
        account: address,
        message: genClaimRefRewardSign(address),
      });
      const token = await executeRecaptcha("form_submit");

      const data = await claimMyReferralReward({
        signature,
        token,
        userAddress: address,
      });

      if (data.success) {
        toast({
          status: "success",
          description: "Nhận thưởng thành công",
        });
      } else {
        toast({
          status: "error",
          description:
            ERROR_MESSAGE[data.code] || ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
      toast({
        status: "error",
        description: "Nhận thưởng thất bại",
      });
    }
    setIsClaimLoading(false);
  };

  const handleRedirectToRefHistory = () => {
    push("/market-place/referral-history");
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
      <Button
        onClick={handleRedirectToRefHistory}
        variant="outline"
        size="auto"
        className="w-full md:flex-1"
      >
        Xem lịch sử
        <ChevronsRight width={24} height={24} />
      </Button>
    </div>
  );
};

export default ReferralClaimBtns;
