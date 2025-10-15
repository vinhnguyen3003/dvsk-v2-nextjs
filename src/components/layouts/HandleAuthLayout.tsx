"use client";
import Cookie from "js-cookie";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { USER_SIGNATURE_KEY, USER_WALLET_KEY } from "@/constants/auth";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useDisconnectWallet } from "@/hooks/useDisconnectWallet";
import { checkIsValidAuth } from "@/utils/auth";
import { useFetchProfile } from "@/hooks/useFetchProfile";

const HandleAuthLayout = () => {
  const { address } = useAccount();
  const handleDisconnect = useDisconnectWallet();
  const { handleFetchProfile } = useFetchProfile();
  const { setWalletConnectProps } = useBoundActions();
  const isOpenModalConnectWallet = useAppSelector(
    (state) => state.walletConnect.isOpenModalConnectWallet,
  );
  const isConnecting = useAppSelector(
    (state) => state.walletConnect.isConnecting,
  );
  const profile = useAppSelector((state) => state.authentication.profile);

  const checkConnection = async () => {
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
    // if (!profile.email) return;
    handleFetchProfile();
  }, []);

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
