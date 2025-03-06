"use client";

import { useEffect } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { getPackageList } from "@/apis/store.api";
import { isProduction } from "@/constants/commons";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";

const HandleDataLayout = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();

  const { setStoreProps } = useBoundActions();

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
        description: `${ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN]}`,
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
    if (!loaded) return;

    handleFetchPackageList();
  }, [loaded]);
  return null;
};

export default HandleDataLayout;
