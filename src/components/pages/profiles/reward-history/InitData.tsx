"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { isProduction } from "@/constants/commons";
import { getRewardHistory } from "@/apis/profile.api";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";

const RewardHistoryInitData = () => {
  const searchParams = useSearchParams();
  const fromDate = searchParams.get("from") || undefined;
  const toDate = searchParams.get("to") || undefined;
  const offset = Number(searchParams.get("offset")) || undefined;
  const commissionLevel = Number(searchParams.get("floor")) || undefined;
  const type = searchParams.get("type") || undefined;
  const status = searchParams.get("status") || undefined;
  const { setProfileProps } = useBoundActions();

  const handleFetchRewardHistory = async () => {
    try {
      setProfileProps({ rewardHistoryLoading: true });
      const { data } = await getRewardHistory({
        fromDate: fromDate,
        toDate: toDate,
        offset: offset,
        commissionLevel,
        type: type,
        status: status,
      });

      if (data?.success) {
        setProfileProps({
          rewardHistory: data?.data,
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
      if (!isProduction) {
        console.error(error);
      }
    } finally {
      setProfileProps({ rewardHistoryLoading: false });
    }
  };

  useEffect(() => {
    handleFetchRewardHistory();
  }, [fromDate, toDate, offset, commissionLevel, type, status]);

  return null;
};

export default RewardHistoryInitData;
