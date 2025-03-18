"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { isProduction } from "@/constants/commons";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";

// Dumb data
const data = {
  success: true,
  data: {
    userId: "0x6b45641fb0a5c21c5e1a25c06304db1d5f",
    totalBranchesCount: 5,
    totalSpent: 0,
    totalBranchSpent: 0,
    vipLevel: 0,
    f1BranchData: [
      {
        userId: "0x1f78472a2f016b09811c6e8fbcf6b7f5f0",
        totalBranchesCount: 5,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x4f5a07f4e0fa40529f9f681cb6f2d6d586",
        totalBranchesCount: 3,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x8a274b462228e90d3a24e732c7137c4d8",
        totalBranchesCount: 2,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x51a8f84909b02f545ff7090d56b4da706",
        totalBranchesCount: 8,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x7a88eada00776b9e6a4052076a2b09b9ff",
        totalBranchesCount: 12,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x2f78472a2f016b09811c6e8fbcf6b7f5f1",
        totalBranchesCount: 5,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x5f5a07f4e0fa40529f9f681cb6f2d6d587",
        totalBranchesCount: 3,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x9a274b462228e90d3a24e732c7137c4d9",
        totalBranchesCount: 2,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x61a8f84909b02f545ff7090d56b4da707",
        totalBranchesCount: 8,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x8a88eada00776b9e6a4052076a2b09b9ff",
        totalBranchesCount: 12,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      // 10 additional entries with unique userIds
      {
        userId: "0x2a78472a2f016b09811c6e8fbcf6b7f5f2",
        totalBranchesCount: 5,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x6f5a07f4e0fa40529f9f681cb6f2d6d588",
        totalBranchesCount: 3,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x7b274b462228e90d3a24e732c7137c4d1",
        totalBranchesCount: 2,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x8e1a8f84909b02f545ff7090d56b4da708",
        totalBranchesCount: 8,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x1f8a88eada00776b9e6a4052076a2b09b9",
        totalBranchesCount: 12,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x123f78472a2f016b09811c6e8fbcf6b7f3",
        totalBranchesCount: 5,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x45f5a07f4e0fa40529f9f681cb6f2d6d599",
        totalBranchesCount: 3,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x67a274b462228e90d3a24e732c7137c4d3",
        totalBranchesCount: 2,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x99a8f84909b02f545ff7090d56b4da709",
        totalBranchesCount: 8,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
      {
        userId: "0x0a88eada00776b9e6a4052076a2b09b9aa",
        totalBranchesCount: 12,
        totalSpent: 0,
        totalBranchSpent: 0,
        vipLevel: 0,
      },
    ],
  },
};

const BranchManagementInitData = () => {
  const { loaded, executeRecaptcha } = useReCaptcha();
  const { address } = useAccount();
  const searchParams = useSearchParams();
  const offset = Number(searchParams.get("offset")) || undefined;
  const currentBranch = searchParams.get("current") || "";
  // Redux
  const { setProfileProps } = useBoundActions();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );
  const searchBranch = useAppSelector(
    (state) => state.profile.branchManagementSearchKeyword,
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
      const _captchaToken = await executeRecaptcha("get_branch_management");
      // const { data } = await getBranchManagement({
      //   captchaToken: captchaToken,
      //   walletAddress: currentBranch || address,
      //   searchValue:searchBranch,
      //   offset,
      // });

      if (data?.success) {
        setProfileProps({
          branchManagement: data?.data,
        });
      } else {
        toast({
          // description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
          status: "error",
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
  }, [loaded, offset, address, isConnectedWallet, currentBranch, searchBranch]);

  return null;
};

export default BranchManagementInitData;
