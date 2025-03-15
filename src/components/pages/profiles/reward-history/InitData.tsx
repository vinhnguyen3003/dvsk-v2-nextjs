"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { DEFAULT_INIT_TABLE_RESPONSE, isProduction } from "@/constants/commons";
import { getRewardHistory } from "@/apis/profile.api";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { useAppSelector } from "@/hooks/store";

const RewardHistoryInitData = () => {
  const { loaded, executeRecaptcha } = useReCaptcha();
  const { address } = useAccount();
  const searchParams = useSearchParams();
  const fromDate = searchParams.get("from") || undefined;
  const toDate = searchParams.get("to") || undefined;
  const offset = Number(searchParams.get("offset")) || undefined;
  const commissionLevel = Number(searchParams.get("floor")) || undefined;
  const type = searchParams.get("type") || undefined;
  const status = searchParams.get("status") || undefined;
  // Redux
  const { setProfileProps } = useBoundActions();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleFetchRewardHistory = async () => {
    if (!address || !isConnectedWallet) {
      setProfileProps({
        rewardHistory: DEFAULT_INIT_TABLE_RESPONSE,
      });
      return;
    }

    try {
      setProfileProps({ rewardHistoryLoading: true });
      const captchaToken = await executeRecaptcha("get_reward_history");
      const { data } = await getRewardHistory({
        captchaToken: captchaToken,
        fromDate: fromDate,
        toDate: toDate,
        offset: offset,
        walletAddress: address,
        commissionLevel,
        type: type,
        status: status,
      });

      if (data?.success) {
        setProfileProps({
          rewardHistory: data?.data,
        });
      } else {
        toast({
          description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
          status: "error",
        });
      }
    } catch (error) {
      toast({
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        status: "error",
      });
      if (!isProduction) {
        console.error(error);
      }
    }
    setProfileProps({ rewardHistoryLoading: false });
  };

  useEffect(() => {
    if (!loaded) return;

    handleFetchRewardHistory();
  }, [
    loaded,
    fromDate,
    toDate,
    offset,
    address,
    isConnectedWallet,
    commissionLevel,
    type,
  ]);

  return null;
};

export default RewardHistoryInitData;
