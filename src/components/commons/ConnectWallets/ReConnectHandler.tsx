"use client";

import Cookie from "js-cookie";
import { useEffect } from "react";
import { useAccount, useReconnect } from "wagmi";

import { USER_SIGNATURE_KEY, USER_WALLET_KEY } from "@/constants/auth";
import { useBoundActions } from "@/hooks/useBoundActions";
import { config } from "@/wagmi/config";

const ReconnectHandler = () => {
  const { reconnect } = useReconnect({ config });
  const { address } = useAccount();
  const { setWalletConnectProps } = useBoundActions();

  useEffect(() => {
    const userWallet = Cookie.get(USER_WALLET_KEY);
    const userSignature = Cookie.get(USER_SIGNATURE_KEY);

    if (!address && userWallet && userSignature) {
      reconnect({ connectors: config.connectors });
    }
  }, [reconnect, address, setWalletConnectProps]);

  return null;
};

export default ReconnectHandler;
