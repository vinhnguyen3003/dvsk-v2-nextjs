"use client";

import { useEffect } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useSearchParams } from "next/navigation";
import { useAccount } from "wagmi";

import { useBoundActions } from "@/hooks/useBoundActions";
import { DEFAULT_INIT_TABLE_RESPONSE, isProduction } from "@/constants/commons";
import { toast } from "@/hooks/useToast";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { useAppSelector } from "@/hooks/store";
import { getInvitationHistory } from "@/apis/profile.api";

const InvitationHistoryInitData = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const searchParams = useSearchParams();
  const fromDate = searchParams.get("from");
  const toDate = searchParams.get("to");
  const { address, isConnecting } = useAccount();
  // Redux
  const { setProfileProps } = useBoundActions();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleFetchInvitationHistory = async () => {
    if (!loaded) return;

    if (!address && !isConnecting) {
      toast({
        status: "error",
        description: ERROR_MESSAGE[ERROR_CODE.WALLET_NOT_FOUND],
      });
      setProfileProps({
        invitationHistory: DEFAULT_INIT_TABLE_RESPONSE,
      });
      return;
    }

    try {
      setProfileProps({ invitationHistoryLoading: true });
      const captchaToken = await executeRecaptcha("get_invitation_history");
      const response = await getInvitationHistory({
        captchaToken,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
      });

      const data = response.data;
      if (data?.success) {
        console.log("thành công"); // Ghi log trước

        setProfileProps({
          invitationHistory: data?.data,
        });
      } else {
        toast({
          status: "error",
          description:
            ERROR_MESSAGE[data?.code] || ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        });
      }
    } catch (error) {
      if (!isProduction) console.error(error);
      toast({
        status: "error",
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
      });
      setProfileProps({
        invitationHistory: DEFAULT_INIT_TABLE_RESPONSE,
      });
    } finally {
      setProfileProps({ invitationHistoryLoading: false });
    }
  };

  useEffect(() => {
    if (isConnecting || !isConnectedWallet) return;

    handleFetchInvitationHistory();
  }, [loaded, address, fromDate, toDate, isConnecting, isConnectedWallet]);

  return null;
};

export default InvitationHistoryInitData;
