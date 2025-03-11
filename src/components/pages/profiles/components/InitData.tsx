"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";
import { isProduction } from "@/constants/commons";
import { getClaimSummary, getUserRubyBalance } from "@/apis/profile.api";
import { toast } from "@/hooks/useToast";

const ProfileInitData = () => {
  const { address: account } = useAccount();
  const { loaded, executeRecaptcha } = useReCaptcha();
  // Redux
  const { updateUserData } = useBoundActions();
  const triggerFetchUserBalance = useAppSelector(
    (state) => state.profile.triggerFetchUserBalance,
  );
  const triggerFetchClaimSummary = useAppSelector(
    (state) => state.profile.triggerFetchClaimSummary,
  );

  const handleGetWalletAddress = () => {
    updateUserData({
      walletAddress: account || "",
    });
  };

  const handleGetUserBalance = async () => {
    if (!loaded) return;

    try {
      const captchaToken = await executeRecaptcha("get_user_balance");
      const { data } = await getUserRubyBalance({
        walletAddress: account || "",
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

    try {
      const captchaToken = await executeRecaptcha("get_claim_summary");
      const { data } = await getClaimSummary({
        walletAddress: account || "",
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
    handleGetWalletAddress();
  }, [account]);

  useEffect(() => {
    if (!account) return;

    handleGetUserBalance();
  }, [account, loaded, triggerFetchUserBalance]);
  useEffect(() => {
    if (!account) return;

    handleGetClaimSummary();
  }, [account, loaded, triggerFetchClaimSummary]);

  return null;
};

export default ProfileInitData;
