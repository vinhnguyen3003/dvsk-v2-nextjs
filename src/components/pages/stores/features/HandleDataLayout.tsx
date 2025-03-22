"use client";

import { useEffect } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useAccount } from "wagmi";
import {
  getAllowBuyMilitaryPackages,
  getPackageList,
  getUserPurchaseSummary,
} from "@/apis/store.api";
import { isProduction } from "@/constants/commons";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { getUserRubyBalance } from "@/apis/profile.api";
import { useAppSelector } from "@/hooks/store";

const HandleDataLayout = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );
  const { address } = useAccount();
  const { setStoreProps, updateUserData } = useBoundActions();
  const triggerFetchUserBalance = useAppSelector(
    (state) => state.profile.triggerFetchUserBalance,
  );
  const triggerFetchPurchaseSummary = useAppSelector(
    (state) => state.profile.triggerFetchPurchaseSummary,
  );
  const triggerFetchPurchaseAllowInfo = useAppSelector(
    (state) => state.store.triggerFetchPurchaseAllowInfo,
  );

  const isPreventFetchData = !loaded || !address || !isConnectedWallet;

  const handleGetAllowBuyMilitaryPackages = async () => {
    try {
      const captchaToken = await executeRecaptcha("get_allow_buy_packages");
      const data = await getAllowBuyMilitaryPackages(captchaToken);

      if (data?.success && data?.data) {
        setStoreProps({
          allowBuyMilitaryPackages: data.data.allowMilitaryCard?.success,
          allowMerchantPackages: data.data.allowMerchantCard?.success,
        });
      } else {
        toast({
          description:
            "Không thể lấy thông tin mua gói quân hưởng và thương gia",
          status: "error",
        });
      }
    } catch (error) {
      if (!isProduction) {
        console.error(error);
      }
    }
  };

  const handleFetchPackageList = async () => {
    setStoreProps({
      fetchPackageListLoading: true,
    });
    try {
      const captchaToken = await executeRecaptcha("get_package_list");
      const data = await getPackageList(captchaToken);
      if (data?.success) {
        setStoreProps({
          packageList: data?.data,
        });
      } else {
        toast({
          description: "Không thể tải danh sách vật phẩm",
          status: "error",
        });
      }
    } catch (error) {
      toast({
        description: "Không thể tải danh sách vật phẩm",
        status: "error",
      });
      if (!isProduction) {
        console.error(error);
      }
    }
    setStoreProps({
      fetchPackageListLoading: false,
    });
  };

  const handleGetUserBalance = async () => {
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
      }
    } catch (error) {
      if (!isProduction) {
        console.error(error);
      }
    }
  };

  const handleGetUserPurchaseSummary = async () => {
    try {
      const captchaToken = await executeRecaptcha("get_user_purchase_summary");
      const { data } = await getUserPurchaseSummary({
        walletAddress: address || "",
        captchaToken: captchaToken,
      });
      if (data?.success) {
        updateUserData({
          spentAmount: data?.data?.totalSpent,
        });
      }
    } catch (error) {
      if (!isProduction) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    if (isPreventFetchData) return;

    handleFetchPackageList();
    handleGetAllowBuyMilitaryPackages();
  }, [loaded, address, isConnectedWallet]);

  useEffect(() => {
    if (isPreventFetchData) return;

    handleGetAllowBuyMilitaryPackages();
  }, [loaded, address, isConnectedWallet, triggerFetchPurchaseAllowInfo]);

  useEffect(() => {
    if (isPreventFetchData) return;

    handleGetUserPurchaseSummary();
  }, [loaded, address, isConnectedWallet, triggerFetchPurchaseSummary]);

  useEffect(() => {
    if (isPreventFetchData) return;

    handleGetUserPurchaseSummary();
  }, [loaded, address, isConnectedWallet, triggerFetchPurchaseSummary]);

  useEffect(() => {
    if (!loaded || !address || !isConnectedWallet) return;

    handleGetUserBalance();
  }, [loaded, address, triggerFetchUserBalance, isConnectedWallet]);

  return null;
};

export default HandleDataLayout;
