"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useAccount } from "wagmi";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import {
  getBuyPackagesHistory,
  getChestPurchaseHistory,
} from "@/apis/store.api";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { DEFAULT_INIT_TABLE_RESPONSE, isProduction } from "@/constants/commons";
import { PackageName } from "@/types/store";

const StoreInitData = () => {
  const { address } = useAccount();
  const { executeRecaptcha, loaded } = useReCaptcha();
  const searchParams = useSearchParams();
  const offset = Number(searchParams.get("offset") || 0);
  const fromDate = searchParams.get("from") || undefined;
  const toDate = searchParams.get("to") || undefined;
  const status = searchParams.get("status") || undefined;
  const packageName = searchParams.get("package") || PackageName.MilitaryCard;
  const openStatus = searchParams.get("openStatus") || undefined;
  // Redux
  const { setStoreProps } = useBoundActions();
  const isWalletConnected = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const fetchBuyPackageHistory = async () => {
    try {
      setStoreProps({ fetchPurchaseHistoryLoading: true });
      const captchaToken = await executeRecaptcha("buy_packages_history");
      const params = {
        captchaToken,
        offset,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        walletAddress: address || "",
        name: packageName || undefined,
        status,
      };

      const buyPackageData = await getBuyPackagesHistory(params);

      if (buyPackageData?.success) {
        setStoreProps({ buyPackageHistory: buyPackageData.data });
      } else {
        toast({
          status: "error",
          description:
            ERROR_MESSAGE[buyPackageData?.code] ||
            ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        });
        setStoreProps({ buyPackageHistory: DEFAULT_INIT_TABLE_RESPONSE });
      }
    } catch (error) {
      toast({
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        status: "error",
      });
      if (!isProduction) {
        console.error("Chi tiết lỗi trong môi trường dev:", error);
      }
    }
    setStoreProps({ fetchPurchaseHistoryLoading: false });
  };

  const fetchBuyChestHistory = async () => {
    try {
      setStoreProps({ fetchPurchaseHistoryLoading: true });

      const captchaToken = await executeRecaptcha("buy_packages_history");
      const params = {
        captchaToken,
        offset,
        fromDate,
        toDate,
        userAddress: address || "",
        status,
        openStatus,
      };

      const chestPurchaseData = await getChestPurchaseHistory(params);

      if (chestPurchaseData?.success) {
        setStoreProps({ chestPurchaseHistory: chestPurchaseData.data });
      } else {
        toast({
          status: "error",
          description:
            ERROR_MESSAGE[chestPurchaseData?.code] ||
            ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        });
      }
    } catch (error) {
      toast({
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        status: "error",
      });
      if (!isProduction) {
        console.error("Chi tiết lỗi trong môi trường dev:", error);
      }
    }
    setStoreProps({ fetchPurchaseHistoryLoading: false });
  };

  useEffect(() => {
    if (!loaded || !isWalletConnected) {
      setStoreProps({
        buyPackageHistory: DEFAULT_INIT_TABLE_RESPONSE,
      });
      return;
    }

    if (packageName !== PackageName.Chest) {
      fetchBuyPackageHistory();
    }
  }, [
    loaded,
    isWalletConnected,
    packageName,
    status,
    offset,
    fromDate,
    toDate,
  ]);

  useEffect(() => {
    if (!loaded || !isWalletConnected) {
      setStoreProps({
        chestPurchaseHistory: DEFAULT_INIT_TABLE_RESPONSE,
      });
      return;
    }

    if (packageName === PackageName.Chest) {
      fetchBuyChestHistory();
    }
  }, [
    loaded,
    isWalletConnected,
    packageName,
    status,
    offset,
    fromDate,
    toDate,
    openStatus,
  ]);

  return null;
};

export default StoreInitData;
