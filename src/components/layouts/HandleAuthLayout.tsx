"use client";
import Cookie from "js-cookie";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { USER_SIGNATURE_KEY, USER_WALLET_KEY } from "@/constants/auth";
import { IS_CONNECTING_WALLET } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useDisconnectWallet } from "@/hooks/useDisconnectWallet";
import { checkIsValidAuth } from "@/utils/auth";

const HandleAuthLayout = () => {
  const { address } = useAccount();
  const handleDisconnect = useDisconnectWallet();
  const { setWalletConnectProps } = useBoundActions();
  const isOpenModalConnectWallet = useAppSelector(
    (state) => state.walletConnect.isOpenModalConnectWallet,
  );

  const checkConnection = async () => {
    const isConnecting = localStorage.getItem(IS_CONNECTING_WALLET) === "true";

    if (!address || isOpenModalConnectWallet || isConnecting) return;

    const storedWallet = Cookie.get(USER_WALLET_KEY);
    if (address !== storedWallet) {
      handleDisconnect();
    }
  };

  useEffect(() => {
    checkConnection();
  }, [address]);

  useEffect(() => {
    if (!checkIsValidAuth()) {
      setTimeout(() => {
        handleDisconnect();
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
