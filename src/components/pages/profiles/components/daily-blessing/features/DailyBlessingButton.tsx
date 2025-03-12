"use client";

import { useAccount } from "wagmi";

import ConnectWalletButton from "./ConnectWalletButton";
import DailyCheckInButton from "./DailyCheckInButton";

const DailyBlessingButton = () => {
  const { address: account } = useAccount();

  return account ? <DailyCheckInButton /> : <ConnectWalletButton />;
};

export default DailyBlessingButton;
