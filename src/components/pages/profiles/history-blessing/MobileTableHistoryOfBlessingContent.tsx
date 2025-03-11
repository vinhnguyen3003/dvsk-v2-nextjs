import { format } from "date-fns";
import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { DD_MM_YYYY_HH_MM } from "@/constants/datetime";
import { IDailyBlessingHistoryResponse } from "@/types/profile";
import { formatCommaAndDotForBalance } from "@/utils/format";

const MobileTableHistoryOfBlessingContent = ({
  historyList,
}: {
  historyList: Array<IDailyBlessingHistoryResponse>;
}) => {
  return historyList.length === 0 ? (
    <div className="text-center text-red-600">Không có dữ liệu</div>
  ) : (
    <>
      {historyList.map((item, index) => {
        const timeFormatted = format(
          new Date(item.createdAt),
          DD_MM_YYYY_HH_MM,
        );
        const amountFormatted = formatCommaAndDotForBalance(item.amount);

        return (
          <div key={item.id} className="px-4 font-garamond font-semibold">
            {index !== 0 && (
              <div className="flex justify-center py-4">
                <hr className="w-[90%] border border-[#A2AFB1]" />
              </div>
            )}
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
      })}
    </>
  );
};

export default MobileTableHistoryOfBlessingContent;
