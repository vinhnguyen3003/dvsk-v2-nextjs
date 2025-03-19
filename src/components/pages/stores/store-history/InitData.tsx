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
import { isProduction } from "@/constants/commons";
import { PackageName } from "@/types/store";

const StoreInitData = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { address } = useAccount();
  const searchParams = useSearchParams();
  const offset = searchParams.get("offset");
  const fromDate = searchParams.get("from");
  const toDate = searchParams.get("to");

  const { setStoreProps } = useBoundActions();
  const filterByName = useAppSelector((state) => state.store.filterBy.name);
  const filterByStatus = useAppSelector((state) => state.store.filterBy.status);

  const safeOffset = offset ? Number(offset) : 0;

  const fetchBuyPackageHistory = async () => {
    if (!loaded || !address) return;
    if (isNaN(safeOffset)) return;

    try {
      const captchaToken = await executeRecaptcha("buy_packages_history");
      if (!captchaToken) throw new Error("Không lấy được captchaToken");

      const params = {
        captchaToken,
        offset: safeOffset,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        walletAddress: address,
        name: filterByName || undefined,
        status: filterByStatus || undefined,
      };

      const buyPackageData = await getBuyPackagesHistory(params);

      if (buyPackageData?.success) {
        setStoreProps({ buyPackageHistory: buyPackageData.data });
      } else {
        throw new Error(
          buyPackageData?.message || "Lỗi từ getBuyPackagesHistory",
        );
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
  };

  const fetchBuyChestHistory = async () => {
    if (!loaded || !address) return;
    if (isNaN(safeOffset)) return;

    try {
      const captchaToken = await executeRecaptcha("buy_packages_history");
      if (!captchaToken) throw new Error("Không lấy được captchaToken");

      const params = {
        captchaToken,
        offset: safeOffset,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        userAddress: address,
        status: filterByStatus || undefined,
      };

      const chestPurchaseData = await getChestPurchaseHistory(params);

      if (chestPurchaseData?.success) {
        setStoreProps({ chestPurchaseHistory: chestPurchaseData.data });
      } else {
        throw new Error(
          chestPurchaseData?.message || "Lỗi từ getChestPurchaseHistory",
        );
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
  };

  useEffect(() => {
    if (!loaded || !address) {
      setStoreProps({
        buyPackageHistory: { rows: [], total: 0, limit: 10, offset: 0 },
        chestPurchaseHistory: { rows: [], total: 0, limit: 10, offset: 0 },
      });
      toast({
        description: ERROR_MESSAGE[ERROR_CODE.WALLET_NOT_FOUND],
        status: "error",
      });
      return;
    }

    if (filterByName === PackageName.Chest) {
      fetchBuyChestHistory();
    } else {
      fetchBuyPackageHistory();
    }
  }, [loaded, address, filterByName, filterByStatus, offset, fromDate, toDate]);

  return null;
};

export default StoreInitData;
