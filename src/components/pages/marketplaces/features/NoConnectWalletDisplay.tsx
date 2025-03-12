"use client";

import React from "react";
import { useAccount } from "wagmi";
import ConnectWalletBox from "./ConnectWalletBox";
import { useAppSelector } from "@/hooks/store";

const NoConnectWalletDisplay = () => {
  const { address } = useAccount();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  if (address && isConnectedWallet) return;

  return (
    <div className="absolute left-0 top-0 z-[3] flex h-full w-full items-center justify-center bg-[#F4F4EDE5]">
      <ConnectWalletBox />
    </div>
  );
};

export default NoConnectWalletDisplay;
