"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useAccount } from "wagmi";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { getBuyPackagesHistory } from "@/apis/store.api";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { isProduction } from "@/constants/commons";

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

  const handleFetchBuyPackageHistory = async () => {
    if (!loaded) return;

    if (!address) {
      toast({
        description: ERROR_MESSAGE[ERROR_CODE.WALLET_NOT_FOUND],
        status: "error",
      });
      setStoreProps({
        buyPackageHistory: { rows: [], total: 0, limit: 10, offset: 0 },
      });
      return;
    }

    setStoreProps({
      buyPackageHistory: {
        rows: [],
        total: 0,
        limit: 10,
        offset: Number(offset) || 0,
      },
    });

    try {
      const captchaToken = await executeRecaptcha("buy_packages_history");
      const data = await getBuyPackagesHistory({
        captchaToken,
        walletAddress: address,
        name: filterByName || undefined,
        status: filterByStatus || undefined,
        offset: offset ? Number(offset) : 0,
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
      });

      if (data?.success) {
        setStoreProps({
          buyPackageHistory: data.data,
        });
      } else {
        toast({
          description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
          status: "error",
        });
      }
    } catch (error) {
      toast({
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        status: "error",
      });
      if (!isProduction) console.error("Chi tiết lỗi:", error);
    }
  };

  useEffect(() => {
    handleFetchBuyPackageHistory();
  }, [loaded, address, filterByName, filterByStatus, offset, fromDate, toDate]);

  return null;
};

export default StoreInitData;
