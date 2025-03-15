"use client";

import { useEffect } from "react";
import { useAccount, useDisconnect } from "wagmi";
import { useReCaptcha } from "next-recaptcha-v3";
import Cookie from "js-cookie";
import { checkIsValidAuth, removeAuthCookies } from "@/utils/auth";
import { useBoundActions } from "@/hooks/useBoundActions";
import { USER_SIGNATURE_KEY, USER_WALLET_KEY } from "@/constants/auth";
import { useAppSelector } from "@/hooks/store";
import { getMyReferralInfo } from "@/apis/marketPlace.api";
import { isProduction } from "@/constants/commons";

const HandleAuthLayout = () => {
  const { disconnect } = useDisconnect();
  const { setWalletConnectProps } = useBoundActions();
  const { address } = useAccount();
  const { executeRecaptcha, loaded } = useReCaptcha();
  const isOpenModalConnectWallet = useAppSelector(
    (state) => state.walletConnect.isOpenModalConnectWallet,
  );
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleDisconnectWallet = () => {
    disconnect();
    removeAuthCookies();
    setWalletConnectProps({
      userSignature: "",
      userWallet: "",
    });
  };

  const handleGetMyReferralInfo = async () => {
    try {
      const token = await executeRecaptcha("get_referral_info");
      const data = await getMyReferralInfo(address as string, token);
      if (!data.success) {
        handleDisconnectWallet();
      }
    } catch (error) {
      handleDisconnectWallet();
      if (!isProduction) console.log(error);
    }
  };

  useEffect(() => {
    if (!address || !loaded || !isConnectedWallet) return;
    handleGetMyReferralInfo();
  }, [address, loaded, isConnectedWallet]);

  useEffect(() => {
    if (!address || isOpenModalConnectWallet) return;

    if (address !== Cookie.get(USER_WALLET_KEY)) {
      handleDisconnectWallet();
    }
  }, [address]);

  useEffect(() => {
    if (!checkIsValidAuth()) {
      setTimeout(() => {
        handleDisconnectWallet();
      }, 800);
      return;
    }
    const userWallet = Cookie?.get(USER_WALLET_KEY);
    const userSignature = Cookie?.get(USER_SIGNATURE_KEY);
    setWalletConnectProps({
      userSignature,
      userWallet,
    });
  }, []);

  return null;
};

export default HandleAuthLayout;
