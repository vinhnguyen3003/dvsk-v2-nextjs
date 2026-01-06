"use client";

import { useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useBoundActions } from "@/hooks/useBoundActions";
import { DEFAULT_INIT_TABLE_RESPONSE, isProduction } from "@/constants/commons";
import { toast } from "@/hooks/useToast";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { getInvitationHistory } from "@/apis/profile.api";

const InvitationHistoryInitData = () => {
  const searchParams = useSearchParams();
  const fromDate = searchParams.get("from");
  const toDate = searchParams.get("to");
  const { setProfileProps } = useBoundActions();

  const handleFetchInvitationHistory = async () => {
    try {
      setProfileProps({ invitationHistoryLoading: true });

      const response = await getInvitationHistory({
        fromDate: fromDate || undefined,
        toDate: toDate || undefined,
      });

      const data = response.data;
      if (data?.success) {
        setProfileProps({
          invitationHistory: data?.data,
        });
      } else {
        toast({
          status: "error",
          description:
            ERROR_MESSAGE[data?.code] || ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        });
      }
    } catch (error) {
      if (!isProduction) console.error(error);
      toast({
        status: "error",
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
      });
      setProfileProps({
        invitationHistory: DEFAULT_INIT_TABLE_RESPONSE,
      });
    } finally {
      setProfileProps({ invitationHistoryLoading: false });
    }
  };

  useEffect(() => {
    handleFetchInvitationHistory();
  }, [fromDate, toDate]);

  return null;
};

export default InvitationHistoryInitData;
