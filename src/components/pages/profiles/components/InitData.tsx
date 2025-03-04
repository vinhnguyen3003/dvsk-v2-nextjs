"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";
import { isProduction } from "@/constants/commons";

const ProfileInitData = () => {
  const { address: account } = useAccount();
  const { loaded } = useReCaptcha();
  // Redux
  const { updateUserData } = useBoundActions();
  const triggerFetchUserBalance = useAppSelector(
    (state) => state.profile.triggerFetchUserBalance,
  );

  const handleGetWalletAddress = () => {
    updateUserData({
      walletAddress: account || "",
    });
  };

  const handleGetUserBalance = async () => {
    if (!loaded) return;

    try {
      // TODO: Implement get user balance
    } catch (error) {
      if (!isProduction) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    handleGetWalletAddress();
  }, [account]);

  useEffect(() => {
    if (!account) return;

    handleGetUserBalance();
  }, [account, loaded, triggerFetchUserBalance]);

  return null;
};

export default ProfileInitData;
