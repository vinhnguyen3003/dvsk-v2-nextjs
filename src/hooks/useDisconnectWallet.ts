"use client";

import Cookie from "js-cookie";
import { useDisconnect } from "wagmi";

import { E_CONNECTOR_DISPLAY_NAMES } from "@/constants/web3";
import { removeAuthCookies } from "@/utils/auth";
import { useBoundActions } from "./useBoundActions";
import { useAppSelector } from "./store";
import { ACCESS_TOKEN } from "@/constants/auth";

export const useDisconnectWallet = () => {
  const { disconnect } = useDisconnect();
  const { setWalletConnectProps } = useBoundActions();

  const profile = useAppSelector((state) => state.authentication.profile);

  const handleDisconnect = () => {
    disconnect();
    removeAuthCookies();

    setWalletConnectProps({
      userSignature: "",
      userWallet: "",
      isOpenModalConnectWallet: false,
      isShowSignAndConnect: false,
      walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
      isConnecting: false,
    });

    if (!profile.email) {
      Cookie?.remove(ACCESS_TOKEN);
    }
  };

  return handleDisconnect;
};
