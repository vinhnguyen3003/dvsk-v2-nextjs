"use client";

import { format } from "date-fns";
import React, { memo } from "react";
import { DD_MM_YYYY_HH_MM } from "@/constants/datetime";
import { IInvitationHistoryResponse } from "@/types/profile";

interface MobileTableInvitationHistoryContentProps
  extends IInvitationHistoryResponse {
  labelAddress?: string;
  labelTime?: string;
}

const MobileTableInvitationHistoryContent = memo(
  ({
    createdAt,
    username,
    labelAddress = "Cấp dưới",
    labelTime = "Thời gian",
  }: MobileTableInvitationHistoryContentProps) => {
    const timeFormatted = format(new Date(createdAt), DD_MM_YYYY_HH_MM);

    return (
      <div className="space-y-2">
        <div className="flex justify-between text-sm font-medium text-[#0D49AA]">
          <span>{labelAddress}</span>
          <span>{labelTime}</span>
        </div>
        <div className="flex items-center justify-between text-base">
          <span className="flex items-center space-x-1">{username}</span>
          <span>{timeFormatted}</span>
        </div>
      </div>
    );
  },
);

MobileTableInvitationHistoryContent.displayName =
  "MobileTableInvitationHistoryContent";
export default MobileTableInvitationHistoryContent;
