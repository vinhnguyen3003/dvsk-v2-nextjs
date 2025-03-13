"use client";

import React from "react";
import { useAccount } from "wagmi";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";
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
      <FeatureUnclockBox title="Liên kết ví để mở khoá các tính năng nhận quà" />
    </div>
  );
};

export default NoConnectWalletDisplay;
