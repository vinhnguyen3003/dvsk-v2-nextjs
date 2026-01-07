"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";

import { useBoundActions } from "@/hooks/useBoundActions";
import { isProduction } from "@/constants/commons";
import { toast } from "@/hooks/useToast";
import { ERROR_CODE, ERROR_MESSAGE, STATUS_CODE } from "@/constants/message";
import { getDepositRubyHistory } from "@/apis/swapRuby.api";

const RubyConversionHistoryInitData = () => {
  const searchParams = useSearchParams();
  const fromDate = searchParams.get("from");
  const toDate = searchParams.get("to");
  const status = searchParams.get("status") || STATUS_CODE.EXECUTED;
  const { setProfileProps } = useBoundActions();

  const handleFetchDepositRubyHistory = async () => {
    try {
      setProfileProps({ depositRubyHistoryLoading: true });

      const data = await getDepositRubyHistory({
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
        status,
      });
      if (data?.success) {
        setProfileProps({
          depositRubyHistory: data?.data,
        });
      } else {
        toast({
          status: "error",
          description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
        });
      }
    } catch (error) {
      if (!isProduction) console.error(error);
      toast({
        status: "error",
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
      });
    } finally {
      setProfileProps({ depositRubyHistoryLoading: false });
    }
  };

  useEffect(() => {
    handleFetchDepositRubyHistory();
  }, [fromDate, toDate, status]);

  return null;
};

export default RubyConversionHistoryInitData;
