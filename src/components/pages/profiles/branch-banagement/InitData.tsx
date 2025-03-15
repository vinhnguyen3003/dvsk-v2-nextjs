"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { useAccount } from "wagmi";

import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { DEFAULT_INIT_TABLE_RESPONSE, isProduction } from "@/constants/commons";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { useAppSelector } from "@/hooks/store";

// Dumb data
const data = {
  data: {
    rows: [
      {
        createdAt: "2024-04-15T13:25:39.893Z",
        updatedAt: "2024-05-21T07:32:16.615Z",
        deletedAt: null,
        id: 7236,
        userId: "0x6b45641fb0a5c21c5e1a25c06304db1d5f",
        commissionLevel: 3,
        rubyAmount: 845.5607957013131,
        referralId: "0x1f78472a2f016b09811c6e8fbcf6b7f5f0",
      },
      {
        createdAt: "2024-11-22T18:10:14.777Z",
        updatedAt: "2024-09-09T10:46:09.344Z",
        deletedAt: null,
        id: 1954,
        userId: "0x4ad206c75ac0156d8f682d1a22051d47cc",
        commissionLevel: 2,
        rubyAmount: 315.6677398269848,
        referralId: "0x4f5a07f4e0fa40529f9f681cb6f2d6d586",
      },
      {
        createdAt: "2024-10-12T17:47:31.131Z",
        updatedAt: "2024-01-10T11:31:49.738Z",
        deletedAt: null,
        id: 4598,
        userId: "0x2b9807cb9a625d389562fa37ba290e6ef4",
        commissionLevel: 1,
        rubyAmount: 159.41782744174265,
        referralId: "0x8a274b462228e90d3a24e732c7137c4d8",
      },
      {
        createdAt: "2024-09-10T10:30:19.547Z",
        updatedAt: "2025-01-02T08:39:32.028Z",
        deletedAt: null,
        id: 6781,
        userId: "0x89b023a7a532d3f88a5e1e6704c42fc1d4",
        commissionLevel: 4,
        rubyAmount: 935.0125625683653,
        referralId: "0x51a8f84909b02f545ff7090d56b4da706",
      },
      {
        createdAt: "2025-02-15T10:18:34.728Z",
        updatedAt: "2024-12-28T19:10:45.633Z",
        deletedAt: null,
        id: 1024,
        userId: "0x19ab2123e59b9a3e97f29f885b16f1f423",
        commissionLevel: 5,
        rubyAmount: 876.7022519398756,
        referralId: "0x7a88eada00776b9e6a4052076a2b09b9ff",
      },
    ],
    total: 50,
    offset: 0,
    limit: 5,
  },
  success: true,
};

const BranchManagementInitData = () => {
  const { loaded, executeRecaptcha } = useReCaptcha();
  const { address } = useAccount();
  const searchParams = useSearchParams();
  const offset = Number(searchParams.get("offset")) || undefined;
  const _searchValue = searchParams.get("search") || undefined;
  // Redux
  const { setProfileProps } = useBoundActions();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleFetchBranchManagement = async () => {
    if (!address || !isConnectedWallet) {
      setProfileProps({
        branchManagement: DEFAULT_INIT_TABLE_RESPONSE,
      });
      return;
    }

    try {
      setProfileProps({ branchManagementLoading: true });
      const _captchaToken = await executeRecaptcha("get_branch_management");
      // const { data } = await getBranchManagement({
      //   captchaToken: captchaToken,
      //   walletAddress: address,
      //   searchValue,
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
  }, [loaded, offset, address, isConnectedWallet]);

  return null;
};

export default BranchManagementInitData;
