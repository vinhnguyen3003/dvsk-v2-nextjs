"use client";

import axios from "axios";
import { useEffect } from "react";

import {
  getUserCommissionData,
  getSystemConfig,
  getUserRubyBalance,
} from "@/apis/profile.api";
import { isProduction } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { convertVipLevelResToCurrLevel } from "@/utils/profile";
import { URL_GET_WVPC_PRICE_RATE_UPDATE } from "@/utils/url";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { APP_WALLET } from "@/types/common";
import { ACCEPTED_CURRENCY } from "@/types/profile";

const ProfileInitData = () => {
  // Redux
  const { updateUserData, setProfileProps, updateUserCommissionData } =
    useBoundActions();
  const triggerFetchUserBalance = useAppSelector(
    (state) => state.profile.triggerFetchUserBalance,
  );
  const isLoggedIn = useAppSelector((state) => state.authentication.isLoggedIn);

  const handleGetWvpcPriceRate = async () => {
    try {
      const response = await axios.get(URL_GET_WVPC_PRICE_RATE_UPDATE);

      if (response.status) {
        const usd_price_latest = response.data.data;

        setProfileProps({
          wvpcToRubyRate: usd_price_latest,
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
    try {
      const { data } = await getSystemConfig();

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
    try {
      const { data } = await getUserRubyBalance({
        walletName: APP_WALLET.GENERAL,
        currency: ACCEPTED_CURRENCY.RUBY,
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

  const handleGetUserCommissionData = async () => {
    setProfileProps({
      commissionDataLoading: true,
    });

    try {
      const { data } = await getUserCommissionData();
      if (data?.success && data?.data) {
        updateUserCommissionData(data.data);
        setProfileProps({
          currentLevel: convertVipLevelResToCurrLevel(data.data.vipLevel),
        });
      } else {
        toast({
          description: "Không thể lấy thông tin hoa hồng",
          status: "error",
        });
      }
    } catch (error) {
      if (!isProduction) {
        console.error(error);
      }
    } finally {
      setProfileProps({
        commissionDataLoading: false,
      });
    }
  };

  useEffect(() => {
    handleGetWvpcPriceRate();
  }, []);

  useEffect(() => {
    if (!isLoggedIn) return;

    handleGetUserCommissionData();
    handleFetchSystemConfig();
  }, [isLoggedIn]);

  useEffect(() => {
    if (!isLoggedIn) return;

    handleGetUserBalance();
  }, [triggerFetchUserBalance, isLoggedIn]);

  return null;
};

export default ProfileInitData;
