"use client";

import { useEffect } from "react";
import { useDisconnect } from "wagmi";
import Cookie from "js-cookie";
import { checkIsValidAuth, removeAuthCookies } from "@/utils/auth";
import { useBoundActions } from "@/hooks/useBoundActions";
import { USER_SIGNATURE_KEY, USER_WALLET_KEY } from "@/constants/auth";

const HandleAuthLayout = () => {
  const { disconnect } = useDisconnect();
  const { setWalletConnectProps } = useBoundActions();

  useEffect(() => {
    if (!checkIsValidAuth()) {
      setTimeout(() => {
        disconnect();
        removeAuthCookies();
        setWalletConnectProps({
          userSignature: "",
          userWallet: "",
        });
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
