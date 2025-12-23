"use client";

import { useEffect } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useSearchParams } from "next/navigation";
import { useAccount } from "wagmi";

import { useBoundActions } from "@/hooks/useBoundActions";
import { DEFAULT_INIT_TABLE_RESPONSE, isProduction } from "@/constants/commons";
import { toast } from "@/hooks/useToast";
import { ERROR_CODE, ERROR_MESSAGE, STATUS_CODE } from "@/constants/message";
import { getDepositRubyHistory } from "@/apis/swapRuby.api";
import { useAppSelector } from "@/hooks/store";

const RubyConversionHistoryInitData = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const searchParams = useSearchParams();
  const fromDate = searchParams.get("from");
  const toDate = searchParams.get("to");
  const status = searchParams.get("status") || STATUS_CODE.SUCCESS;
  const { address, isConnecting } = useAccount();
  // Redux
  const { setProfileProps } = useBoundActions();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleFetchDepositRubyHistory = async () => {
    if (!loaded) return;

    if (!address && !isConnecting) {
      toast({
        status: "error",
        description: ERROR_MESSAGE[ERROR_CODE.WALLET_NOT_FOUND],
      });
      setProfileProps({
        depositRubyHistory: DEFAULT_INIT_TABLE_RESPONSE,
      });
      return;
    }

    try {
      setProfileProps({ depositRubyHistoryLoading: true });
      const captchaToken = await executeRecaptcha("get_deposit_ruby_history");
      const data = await getDepositRubyHistory({
        userAddress: address || "",
        captchaToken,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        status,
      });
      if (data?.success) {
        setProfileProps({
          depositRubyHistory: data?.data,
        });
      } else {
        toast({
          status: "error",
          description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
        });
      }
    } catch (error) {
      if (!isProduction) console.error(error);
      toast({
        status: "error",
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
      });
    }
    setProfileProps({ depositRubyHistoryLoading: false });
  };

  useEffect(() => {
    if (isConnecting || !isConnectedWallet) return;

    handleFetchDepositRubyHistory();
  }, [
    loaded,
    address,
    fromDate,
    toDate,
    status,
    isConnecting,
    isConnectedWallet,
  ]);

  return null;
};

export default RubyConversionHistoryInitData;
