import { format } from "date-fns";
import Image from "next/image";

import {
  EMPTY_DISPLAY_PATTERN,
  GET_STATIC_IMAGE_URL,
} from "@/constants/commons";
import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass, rewardTypeOptions } from "@/constants/profile";
import { IRewardHistoryResponse } from "@/types/profile";
import { formatCommaAndDotForBalance } from "@/utils/format";
import { cn } from "@/utils";
import { DD_MM_YYYY_HH_MM } from "@/constants/datetime";

const MobileTableRewardHistoryContent = ({
  id,
  commissionLevel,
  commissionPercentage,
  amount,
  type,
  status,
  createdAt,
  commissionBuyer,
}: IRewardHistoryResponse) => {
  const amountFormatted = formatCommaAndDotForBalance(amount);
  const timeFormatted = format(new Date(createdAt), DD_MM_YYYY_HH_MM);
  const commissionPercentageFormatted = `${formatCommaAndDotForBalance(commissionPercentage * 100)}%`;

  const renderType = rewardTypeOptions.find(
    (item) => item.value === type,
  )?.label;

  return (
    <div key={id}>
      <span className="mb-3 inline-flex items-center gap-1 font-semibold">
        {commissionBuyer?.username || EMPTY_DISPLAY_PATTERN}
      </span>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 text-[#0D49AA]">
          <span className="flex h-[37px] items-center justify-center rounded-lg border-2 border-solid border-[#68B684] bg-[#E1F0E6] px-3 text-[#68B684]">
            Cấp độ: {commissionLevel}
          </span>
          <span className="flex h-[37px] items-center justify-center gap-4 rounded-lg border-2 border-solid border-[#C61B27] bg-[#FBE5E6] px-3 text-[#C61B27]">
            Hoa hồng: {commissionPercentageFormatted}
          </span>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between font-semibold text-[#0D49AA]">
        <span>Trạng thái</span>
        <span className="inline-flex items-center gap-1">
          Số lượng
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="icon"
            width={12}
            height={12}
          />
        </span>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <span className={cn(getStatusClass(status))}>
          {STATUS_MESSAGES[status]}
        </span>
        <span className="inline-flex items-center gap-1">
          {amountFormatted}
        </span>
      </div>
      <div className="mt-4 flex items-center justify-between font-semibold text-[#0D49AA]">
        <span>Thời gian</span>
        <span>Loại</span>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <span>{timeFormatted}</span>
        <span>{renderType}</span>
      </div>
    </div>
  );
};

export default MobileTableRewardHistoryContent;
