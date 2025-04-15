"use client";

import { useDisconnect } from "wagmi";

import { IS_CONNECTING_WALLET } from "@/constants/commons";
import { E_CONNECTOR_DISPLAY_NAMES } from "@/constants/web3";
import { removeAuthCookies } from "@/utils/auth";
import { useBoundActions } from "./useBoundActions";

export const useDisconnectWallet = () => {
  const { disconnect } = useDisconnect();
  const { setWalletConnectProps } = useBoundActions();

  const handleDisconnect = () => {
    disconnect();
    removeAuthCookies();
    setWalletConnectProps({
      userSignature: "",
      userWallet: "",
      isOpenModalConnectWallet: false,
      isShowSignAndConnect: false,
      walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
    });
    localStorage.removeItem(IS_CONNECTING_WALLET);
  };

  return handleDisconnect;
};
