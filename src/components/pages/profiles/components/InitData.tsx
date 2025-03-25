"use client";

import axios from "axios";
import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import {
  getClaimSummary,
  getSystemConfig,
  getUserRubyBalance,
} from "@/apis/profile.api";
import { isProduction } from "@/constants/commons";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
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
          wvpcToRubyRate: data.data.summary.usd_price_latest,
        });
      } else {
        setProfileProps({
          wvpcToRubyRate: 0,
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  const handleFetchSystemConfig = async () => {
    if (!loaded) return;

    try {
      const captchaToken = await executeRecaptcha("get_system_config");
      const { data } = await getSystemConfig({
        captchaToken: captchaToken,
      });
      if (data?.success) {
        setProfileProps({
          systemConfig: data?.data,
        });
      } else {
        toast({
          description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
          status: "error",
        });
      }
    } catch (error) {
      if (!isProduction) {
        console.error(error);
      }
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

    handleFetchSystemConfig();
  }, [loaded, isConnectedWallet, address]);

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
