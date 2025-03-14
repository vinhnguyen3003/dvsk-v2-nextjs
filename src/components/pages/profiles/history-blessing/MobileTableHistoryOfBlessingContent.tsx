import { format } from "date-fns";
import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { DD_MM_YYYY_HH_MM } from "@/constants/datetime";
import { IDailyBlessingHistoryResponse } from "@/types/profile";
import { formatCommaAndDotForBalance } from "@/utils/format";

const MobileTableHistoryOfBlessingContent = ({
  createdAt,
  amount,
}: IDailyBlessingHistoryResponse) => {
  const timeFormatted = format(new Date(createdAt), DD_MM_YYYY_HH_MM);
  const amountFormatted = formatCommaAndDotForBalance(amount);

  return (
    <div className="p-6 pb-2 font-garamond font-semibold">
      <div className="flex items-center justify-between text-[#0D49AA]">
        <span>Thời gian</span>

        <span className="inline-flex items-center gap-1">
          <span>Số lượng</span>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="icon"
            width={16}
            height={16}
          />
        </span>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <span className="text-black">{timeFormatted} &ensp;</span>
        <span className="text-black">{amountFormatted} &ensp;</span>
      </div>
    </div>
  );
};

export default MobileTableHistoryOfBlessingContent;
