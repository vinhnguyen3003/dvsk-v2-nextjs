"use client";

import { format } from "date-fns";
import React, { memo } from "react";
import CopyButton from "@/components/commons/CopyButton";
import { DD_MM_YYYY_HH_MM } from "@/constants/datetime";
import { IInvitationHistoryResponse } from "@/types/profile";
import { formatTrxId } from "@/utils/format";

interface MobileTableInvitationHistoryContentProps
  extends IInvitationHistoryResponse {
  labelAddress?: string;
  labelTime?: string;
}

const MobileTableInvitationHistoryContent = memo(
  ({
    createdAt,
    userId,
    labelAddress = "Địa chỉ ví cấp dưới",
    labelTime = "Thời gian",
  }: MobileTableInvitationHistoryContentProps) => {
    const userIdFormatted = formatTrxId(userId);
    const timeFormatted = format(new Date(createdAt), DD_MM_YYYY_HH_MM);

    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium text-[#0D49AA]">
          <span>{labelAddress}</span>
          <span>{labelTime}</span>
        </div>
        <div className="flex items-center justify-between text-base">
          <div className="flex items-center space-x-1">
            <span>{userIdFormatted}</span>
            <CopyButton value={userId} />
          </div>
          <span>{timeFormatted}</span>
        </div>
      </div>
    );
  },
);

MobileTableInvitationHistoryContent.displayName =
  "MobileTableInvitationHistoryContent";
export default MobileTableInvitationHistoryContent;
