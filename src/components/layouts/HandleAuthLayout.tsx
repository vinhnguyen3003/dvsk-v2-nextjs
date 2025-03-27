"use client";

import { useEffect } from "react";
import { useAccount, useDisconnect } from "wagmi";
import Cookie from "js-cookie";
import { checkIsValidAuth, removeAuthCookies } from "@/utils/auth";
import { useBoundActions } from "@/hooks/useBoundActions";
import { USER_SIGNATURE_KEY, USER_WALLET_KEY } from "@/constants/auth";
import { useAppSelector } from "@/hooks/store";

const HandleAuthLayout = () => {
  const { disconnect } = useDisconnect();
  const { setWalletConnectProps } = useBoundActions();
  const { address } = useAccount();
  const isOpenModalConnectWallet = useAppSelector(
    (state) => state.walletConnect.isOpenModalConnectWallet,
  );

  const handleDisconnectWallet = () => {
    disconnect();
    removeAuthCookies();
    setWalletConnectProps({
      userSignature: "",
      userWallet: "",
    });
    localStorage.removeItem("isConnecting");
  };

  useEffect(() => {
    const checkConnection = async () => {
      await new Promise((resolve) => setTimeout(resolve, 100));
      const isConnecting = localStorage.getItem("isConnecting") === "true";

      if (!address || isOpenModalConnectWallet || isConnecting) return;

      const storedWallet = Cookie.get(USER_WALLET_KEY);
      if (address !== storedWallet) {
        handleDisconnectWallet();
      }
    };
    checkConnection();

    return () => {
      localStorage.removeItem("isConnecting");
    };
  }, [address]);

  useEffect(() => {
    const isConnecting = localStorage.getItem("isConnecting") === "true";
    if (!checkIsValidAuth() && !isConnecting) {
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
