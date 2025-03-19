"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { getBranchManagement } from "@/apis/profile.api";
import { isProduction } from "@/constants/commons";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";

const BranchManagementInitData = () => {
  const { loaded, executeRecaptcha } = useReCaptcha();
  const { address } = useAccount();
  const searchParams = useSearchParams();
  const offset = Number(searchParams.get("offset")) || undefined;
  const currentBranch = searchParams.get("current") || address || "";
  // Redux
  const { setProfileProps } = useBoundActions();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleFetchBranchManagement = async () => {
    if (!address || !isConnectedWallet) {
      setProfileProps({
        branchManagement: {
          f1BranchData: [],
          totalBranchesCount: 0,
          totalSpent: 0,
          vipLevel: 0,
          totalBranchSpent: 0,
          userId: "",
        },
      });
      return;
    }

    try {
      setProfileProps({ branchManagementLoading: true });
      const captchaToken = await executeRecaptcha("get_branch_management");
      const { data } = await getBranchManagement({
        captchaToken: captchaToken,
        walletAddress: currentBranch,
      });

      if (data?.success) {
        setProfileProps({
          branchManagement: data?.data,
        });
      } else {
        toast({
          description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
          status: "error",
        });
        // router.replace(`/profile/branch-management?current=${address}`);
        setProfileProps({
          branchManagement: {
            f1BranchData: [],
            totalBranchesCount: 0,
            totalSpent: 0,
            vipLevel: 0,
            totalBranchSpent: 0,
            userId: currentBranch,
          },
        });
      }
    } catch (error) {
      toast({
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        status: "error",
      });
      if (!isProduction) {
        console.error(error);
      }
    }
    setProfileProps({ branchManagementLoading: false });
  };

  useEffect(() => {
    if (!loaded) return;

    handleFetchBranchManagement();
  }, [loaded, offset, address, isConnectedWallet, currentBranch]);

  return null;
};

export default BranchManagementInitData;
