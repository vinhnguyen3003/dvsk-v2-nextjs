"use client";

import { useEffect } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { getPackageList } from "@/apis/store.api";
import { isProduction } from "@/constants/commons";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { useAppSelector } from "@/hooks/store";

const HandleDataLayout = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();

  const { setStoreProps } = useBoundActions();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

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

  useEffect(() => {
    if (!loaded || !isConnectedWallet) return;

    handleFetchPackageList();
  }, [loaded, isConnectedWallet]);
  return null;
};

export default HandleDataLayout;
