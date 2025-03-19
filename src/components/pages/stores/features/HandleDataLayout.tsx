"use client";

import { useEffect } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useAccount } from "wagmi";
import { getPackageList, getUserPurchaseSummary } from "@/apis/store.api";
import { getAllowBuyMilitaryPackages } from "@/apis/store.api";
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

  const handleGetAllowBuyMilitaryPackages = async () => {
    try {
      const captchaToken = await executeRecaptcha(
        "get_allow_buy_military_packages",
      );
      const data = await getAllowBuyMilitaryPackages(captchaToken);

      if (data?.success) {
        setStoreProps({
          allowBuyMilitaryPackages: data?.data.allowMilitaryCard,
        });
      } else {
        toast({
          description: "Không thể lấy thông tin mua gói quân hưởng",
          status: "error",
        });
      }
    } catch (error) {
      if (!isProduction) {
        console.error(error);
      }
    }
  };
  const handleGetAllowBuyMerchantPackages = async () => {
    try {
      const captchaToken = await executeRecaptcha(
        "get_allow_buy_merchant_packages",
      );
      const data = await getAllowBuyMilitaryPackages(captchaToken);

      if (data?.success) {
        setStoreProps({
          allowMerchantPackages: data?.data.allowMerchantCard,
        });
      } else {
        toast({
          description: "Không thể lấy thông tin mua gói thương gia",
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
    if (!loaded || !address || !isConnectedWallet) return;

    handleGetUserPurchaseSummary();
    handleFetchPackageList();
    handleGetAllowBuyMilitaryPackages();
    handleGetAllowBuyMerchantPackages();
  }, [loaded, address, isConnectedWallet]);

  useEffect(() => {
    if (!loaded || !address || !isConnectedWallet) return;

    handleGetUserBalance();
  }, [loaded, address, triggerFetchUserBalance, isConnectedWallet]);

  return null;
};

export default HandleDataLayout;
