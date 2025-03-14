"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { DEFAULT_INIT_TABLE_RESPONSE, isProduction } from "@/constants/commons";
// import { getRewardHistory } from "@/apis/profile.api";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { fakeData } from "@/constants/profile";
import { useAppSelector } from "@/hooks/store";

const RewardHistoryInitData = () => {
  const { loaded } = useReCaptcha();
  const { address } = useAccount();
  const searchParams = useSearchParams();
  const fromDate = searchParams.get("from");
  const toDate = searchParams.get("to");
  const offset = searchParams.get("offset");
  // const floor = searchParams.get("floor");
  // const commission = searchParams.get("commission");
  // const type = searchParams.get("type");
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
      // const captchaToken = await executeRecaptcha("get_reward_history");
      // const { data } = await getRewardHistory({
      //   captchaToken: captchaToken,
      //   fromDate: fromDate ? fromDate : undefined,
      //   toDate: toDate ? toDate : undefined,
      //   offset: offset ? Number(offset) : undefined,
      //   walletAddress: address,
      //   floor: floor ? floor : undefined,
      //   commission: commission ? commission : undefined,
      //   type: type ? type : undefined,
      // });
      const data = fakeData;
      if (data?.success) {
        setProfileProps({
          rewardHistory: data?.data,
        });
      } else {
        // toast({
        //   description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
        //   status: "error",
        // });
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
    // if (!loaded) return;
    handleFetchRewardHistory();
  }, [loaded, fromDate, toDate, offset, address, isConnectedWallet]);

  return null;
};

export default RewardHistoryInitData;
