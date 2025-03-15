import CopyButton from "@/components/commons/CopyButton";
import { DD_MM_YYY_HH_MM } from "@/constants/datetime";
import { IInvitationHistoryResponse } from "@/types/profile";
import { formatTrxId } from "@/utils/format";
import { format } from "date-fns";
import React from "react";

const MobileTableInvitationHistoryContent = ({
  createdAt,
  userId,
}: IInvitationHistoryResponse) => {
  const userIdFormatted = formatTrxId(userId);
  const timeFormatted = format(new Date(createdAt), DD_MM_YYY_HH_MM);

  return (
    <div>
      {" "}
      <div className="flex items-center justify-between text-[#0D49AA]">
        <span>Địa chỉ ví cấp dưới</span>
        <span>Thời gian</span>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <div className="flex items-center">
          <span>{userIdFormatted} &ensp;</span>
          <CopyButton value={userId} />
        </div>
        <span>{timeFormatted}</span>
      </div>
    </div>
  );
};

export default MobileTableInvitationHistoryContent;
