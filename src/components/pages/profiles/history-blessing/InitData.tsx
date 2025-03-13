"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { DEFAULT_INIT_TABLE_RESPONSE, isProduction } from "@/constants/commons";
import { getDailyBlessingHistory } from "@/apis/profile.api";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { useAppSelector } from "@/hooks/store";

const HistoryOfBlessingInitData = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { address } = useAccount();
  const searchParams = useSearchParams();
  const fromDate = searchParams.get("from");
  const toDate = searchParams.get("to");
  const offset = searchParams.get("offset");
  // Redux
  const { setProfileProps } = useBoundActions();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleFetchBlessingHistory = async () => {
    if (!address) {
      setProfileProps({
        blessingHistory: DEFAULT_INIT_TABLE_RESPONSE,
      });
      return;
    }

    try {
      setProfileProps({ blessingHistoryLoading: true });
      const captchaToken = executeRecaptcha("get_daily_blessing_history");
      const { data } = await getDailyBlessingHistory({
        captchaToken: String(captchaToken),
        fromDate: fromDate ? fromDate : undefined,
        toDate: toDate ? toDate : undefined,
        offset: offset ? Number(offset) : undefined,
        walletAddress: address,
      });
      if (data?.success) {
        setProfileProps({
          blessingHistory: data?.data,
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
    setProfileProps({ blessingHistoryLoading: false });
  };

  useEffect(() => {
    if (!loaded || !isConnectedWallet) return;

    handleFetchBlessingHistory();
  }, [loaded, fromDate, toDate, offset, address, isConnectedWallet]);

  return null;
};

export default HistoryOfBlessingInitData;
