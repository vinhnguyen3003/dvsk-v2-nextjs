"use client";

import axios from "axios";
import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { getClaimSummary, getUserRubyBalance } from "@/apis/profile.api";
import { isProduction } from "@/constants/commons";
import { DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE } from "@/constants/marketPlace";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { URL_GET_WVPC_PRICE_RATE } from "@/utils/url";

const ProfileInitData = () => {
  const { address } = useAccount();
  const { loaded, executeRecaptcha } = useReCaptcha();
  // Redux
  const { updateUserData, setProfileProps } = useBoundActions();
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

  const handleGetWvpcPriceRate = async () => {
    try {
      const data = await axios.get(URL_GET_WVPC_PRICE_RATE);

      if (data?.status) {
        setProfileProps({
          wvpc2rubyRate:
            data.data.summary.usd_price_latest ||
            DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE,
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  const handleGetUserBalance = async () => {
    if (!loaded) return;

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
    handleGetWvpcPriceRate();
  }, []);

  useEffect(() => {
    if (!isConnectedWallet || !address) return;

    handleGetUserBalance();
  }, [loaded, triggerFetchUserBalance, isConnectedWallet, address]);

  useEffect(() => {
    if (!isConnectedWallet || !address) return;

    handleGetClaimSummary();
  }, [loaded, triggerFetchClaimSummary, isConnectedWallet, address]);

  return null;
};

export default ProfileInitData;
