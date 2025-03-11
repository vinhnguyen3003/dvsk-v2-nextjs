"use client";

import ConnectWalletButton from "./ConnectWalletButton";
import DailyCheckInButton from "./DailyCheckInButton";
import { useAppSelector } from "@/hooks/store";

const DailyBlessingButton = () => {
  const userData = useAppSelector((state) => state.profile.userData);

  const account = userData?.walletAddress;

  return account ? <DailyCheckInButton /> : <ConnectWalletButton />;
};

export default DailyBlessingButton;
