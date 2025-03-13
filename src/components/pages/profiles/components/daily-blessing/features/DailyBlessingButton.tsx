"use client";

import { useAccount } from "wagmi";

import ConnectWalletButton from "./ConnectWalletButton";
import DailyCheckInButton from "./DailyCheckInButton";
import { useAppSelector } from "@/hooks/store";

const DailyBlessingButton = () => {
  const { address } = useAccount();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return address && isConnectedWallet ? (
    <DailyCheckInButton />
  ) : (
    <ConnectWalletButton />
  );
};

export default DailyBlessingButton;
