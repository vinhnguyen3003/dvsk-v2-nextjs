"use client";

import { useEffect } from "react";
import { getLuckyChestList, getPackageList } from "@/apis/store.api";
import { getAllowBuyMilitaryPackages } from "@/apis/store.api";
import { isProduction } from "@/constants/commons";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { getUserRubyBalance } from "@/apis/profile.api";
import { useAppSelector } from "@/hooks/store";
import { APP_WALLET } from "@/types/common";
import { ACCEPTED_CURRENCY } from "@/types/profile";

const HandleDataLayout = () => {
  const { setStoreProps, updateUserData } = useBoundActions();
  const triggerFetchUserBalance = useAppSelector(
    (state) => state.profile.triggerFetchUserBalance,
  );
  const triggerFetchPurchaseAllowInfo = useAppSelector(
    (state) => state.store.triggerFetchPurchaseAllowInfo,
  );
  const triggerFetchLuckyChestList = useAppSelector(
    (state) => state.store.triggerFetchLuckyChestList,
  );

  const handleGetAllowBuyMilitaryPackages = async () => {
    try {
      const data = await getAllowBuyMilitaryPackages();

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
      const data = await getPackageList();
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
    } finally {
      setStoreProps({
        fetchPackageListLoading: false,
      });
    }
  };

  const handleFetchLuckyChestList = async () => {
    try {
      const data = await getLuckyChestList();

      if (data?.success) {
        setStoreProps({
          luckyChestList: data?.data?.rows || [],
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
      }
    } catch (error) {
      if (!isProduction) {
        console.error(error);
      }
    }
  };

  useEffect(() => {
    handleFetchPackageList();
  }, []);

  useEffect(() => {
    handleFetchLuckyChestList();
  }, [triggerFetchLuckyChestList]);

  useEffect(() => {
    handleGetAllowBuyMilitaryPackages();
  }, [triggerFetchPurchaseAllowInfo]);

  useEffect(() => {
    handleGetUserBalance();
  }, [triggerFetchUserBalance]);

  return null;
};

export default HandleDataLayout;
