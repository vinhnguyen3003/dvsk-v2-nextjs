"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect, useMemo, useState } from "react";
import { useAccount } from "wagmi";
import { signMessage } from "@wagmi/core";

import { Button } from "@/components/ui/Button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/Tooltip";
import { useBoundActions } from "@/hooks/useBoundActions";
import { config } from "@/wagmi/config";
import { genDailyClaimSign } from "@/utils/signature";
import { claimDailyBlessing, getDailyClaimStatus } from "@/apis/profile.api";
import { formatCommaAndDotForBalance } from "@/utils/format";
import { generateUUID } from "@/utils";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { toast } from "@/hooks/useToast";
import { isProduction } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";

const DailyCheckInButton = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { address } = useAccount();
  // Redux
  const { setProfileProps } = useBoundActions();
  const [dailyBlessingStatus, setDailyBlessingStatus] = useState<{
    isClaimed: boolean;
    allowClaim: boolean;
  }>({ isClaimed: false, allowClaim: false });
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const renderTooltipText = useMemo(() => {
    if (!dailyBlessingStatus.allowClaim) {
      return "Địa chỉ ví của bạn không thể nhận chúc phúc hàng ngày";
    }
    if (dailyBlessingStatus.allowClaim && dailyBlessingStatus.isClaimed) {
      return "Hôm nay bạn đã nhận chúc phúc rồi";
    }
    return "";
  }, [dailyBlessingStatus, address]);

  const handleClaimDailyBlessing = async () => {
    try {
      const captchaToken = await executeRecaptcha("daily_check_in");

      const signature = await signMessage(config, {
        account: address,
        message: genDailyClaimSign({ userAddress: address as string }),
      });

      const { data } = await claimDailyBlessing({
        walletAddress: address || "",
        captchaToken,
        signature,
      });
      if (data?.success) {
        const rubyClaimed = formatCommaAndDotForBalance(data?.data);
        toast({
          status: "success",
          description: `Bạn đã nhận được ${rubyClaimed} RUBY từ chúc phúc hàng ngày`,
        });
        await handleCheckClaimStatus();
        setProfileProps({
          triggerFetchUserBalance: generateUUID(),
          triggerFetchClaimSummary: generateUUID(),
        });
      } else {
        if (data?.code) {
          const errorMessage = ERROR_MESSAGE[data.code || ERROR_CODE.TRY_AGAIN];
          toast({
            status: "error",
            description: errorMessage,
          });
          return;
        }
      }
    } catch (error) {
      toast({
        status: "error",
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
      });
      if (!isProduction) {
        console.error(error);
      }
    }
  };
  const handleCheckClaimStatus = async () => {
    try {
      const captchaToken = await executeRecaptcha("check_daily_check_in");
      const { data } = await getDailyClaimStatus({
        walletAddress: address || "",
        captchaToken,
      });
      if (data?.success) {
        const res = data?.data;
        setDailyBlessingStatus({
          isClaimed: res?.isClaimed,
          allowClaim: res?.allowClaim,
        });
      } else {
        toast({
          status: "error",
          description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
        });
        setDailyBlessingStatus({
          isClaimed: false,
          allowClaim: false,
        });
      }
    } catch (error) {
      toast({
        status: "error",
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
      });
      if (!isProduction) {
        console.error(error);
      }
    }
  };
  useEffect(() => {
    if (!loaded || !isConnectedWallet) return;

    handleCheckClaimStatus();
  }, [loaded, address, isConnectedWallet]);

  return (
    <TooltipProvider delayDuration={500}>
      {!dailyBlessingStatus.allowClaim || dailyBlessingStatus.isClaimed ? (
        <Tooltip>
          <TooltipTrigger
            disabled
            className="shadow-text h-[53px] w-[140px] bg-gradient-to-t from-[#6B0E01] to-[#BF0D0D] text-base leading-none text-[#F6DFA9] disabled:cursor-not-allowed disabled:opacity-50 md:text-lg lg:h-[63px] lg:w-[178px] lg:text-2xl"
          >
            Điểm danh
          </TooltipTrigger>
          <TooltipContent className="bg-neutral-300 font-garamond">
            {renderTooltipText}
          </TooltipContent>
        </Tooltip>
      ) : (
        <Button
          variant="primary"
          className="h-[53px] w-[140px] text-base text-white md:text-lg lg:h-[63px] lg:w-[178px] lg:text-2xl"
          onClick={handleClaimDailyBlessing}
        >
          Điểm danh
        </Button>
      )}
    </TooltipProvider>
  );
};

export default DailyCheckInButton;
