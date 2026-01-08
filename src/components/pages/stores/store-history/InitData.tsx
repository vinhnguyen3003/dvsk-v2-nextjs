"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import {
  getBuyPackagesHistory,
  getChestPurchaseHistory,
  getLuckyChestPurchaseHistory,
} from "@/apis/store.api";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { DEFAULT_INIT_TABLE_RESPONSE, isProduction } from "@/constants/commons";
import { PackageName } from "@/types/store";

const StoreInitData = () => {
  const searchParams = useSearchParams();
  const offset = Number(searchParams.get("offset") || 0);
  const fromDate = searchParams.get("from") || undefined;
  const toDate = searchParams.get("to") || undefined;
  const status = searchParams.get("status") || undefined;
  const packageName = searchParams.get("package") || PackageName.MerchantCard;
  const openStatus = searchParams.get("openStatus") || undefined;

  const { setStoreProps } = useBoundActions();

  const fetchBuyPackageHistory = async () => {
    try {
      setStoreProps({ fetchPurchaseHistoryLoading: true });

      const params = {
        offset,
        fromDate,
        toDate,
        name: packageName,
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
    } finally {
      setStoreProps({ fetchPurchaseHistoryLoading: false });
    }
  };

  const fetchBuyChestHistory = async () => {
    try {
      setStoreProps({ fetchPurchaseHistoryLoading: true });

      const params = {
        offset,
        fromDate,
        toDate,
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

  const fetchLuckyChestHistory = async () => {
    try {
      setStoreProps({ fetchPurchaseHistoryLoading: true });

      const luckyChestPurchaseData = await getLuckyChestPurchaseHistory({
        fromDate,
        toDate,
        offset,
        status,
        openStatus,
      });

      if (luckyChestPurchaseData?.success) {
        setStoreProps({
          luckyChestPurchaseHistory: luckyChestPurchaseData.data,
        });
      } else {
        toast({
          status: "error",
          description:
            ERROR_MESSAGE[luckyChestPurchaseData?.code] ||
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
    } finally {
      setStoreProps({ fetchPurchaseHistoryLoading: false });
    }
  };

  useEffect(() => {
    if (packageName === PackageName.Chest) {
      fetchBuyChestHistory();
      return;
    }

    if (packageName === PackageName.LuckyChest) {
      fetchLuckyChestHistory();
      return;
    }

    if (
      [PackageName.MilitaryCard, PackageName.MerchantCard].includes(
        packageName as PackageName,
      )
    ) {
      fetchBuyPackageHistory();
    }
  }, [packageName, status, offset, fromDate, toDate, openStatus]);

  return null;
};

export default StoreInitData;
