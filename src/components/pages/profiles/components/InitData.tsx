"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { getClaimSummary, getUserRubyBalance } from "@/apis/profile.api";
import { isProduction } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";

const ProfileInitData = () => {
  const { address } = useAccount();
  const { loaded, executeRecaptcha } = useReCaptcha();
  // Redux
  const { updateUserData } = useBoundActions();
  const triggerFetchUserBalance = useAppSelector(
    (state) => state.profile.triggerFetchUserBalance,
  );
  const triggerFetchClaimSummary = useAppSelector(
    (state) => state.profile.triggerFetchClaimSummary,
  );
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleGetUserBalance = async () => {
    if (!loaded) return;
    if (!address) return;

    try {
      const captchaToken = await executeRecaptcha("get_user_balance");
      const { data } = await getUserRubyBalance({
        walletAddress: address || "",
        captchaToken: captchaToken,
      });
      if (data?.success) {
        updateUserData({
          rubyAmount: data?.data,
        });
      } else {
        toast({
          description: "Không thể lấy số dư người dùng",
          status: "error",
        });
      }
    } catch (error) {
      if (!isProduction) {
        console.error(error);
      }
    }
  };

  const handleGetClaimSummary = async () => {
    if (!loaded) return;
    if (!address) return;

    try {
      const captchaToken = await executeRecaptcha("get_claim_summary");
      const { data } = await getClaimSummary({
        walletAddress: address || "",
        captchaToken: captchaToken,
      });
      if (data?.success) {
        const res = data?.data;
        updateUserData({
          maxClaimableAmount: res?.maxClaimableAmount,
          claimedAmount: res?.claimedAmount,
        });
      } else {
        toast({
          description: "Không thể lấy số dư người dùng",
          status: "error",
        });
      }
    } catch (error) {
      if (!isProduction) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    if (!address || !isConnectedWallet) {
      updateUserData({
        rubyAmount: 0,
      });
      return;
    }

    handleGetUserBalance();
  }, [loaded, triggerFetchUserBalance, address, isConnectedWallet]);
  useEffect(() => {
    if (!address || !isConnectedWallet) return;

    handleGetClaimSummary();
  }, [loaded, triggerFetchClaimSummary, address, isConnectedWallet]);

  return null;
};

export default ProfileInitData;
