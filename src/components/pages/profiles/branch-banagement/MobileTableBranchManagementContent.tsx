import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { IBranchManagementResponse } from "@/types/profile";
import { formatCommaAndDotForBalance, formatTrxId } from "@/utils/format";
import Image from "next/image";

const MobileTableBranchManagementContent = ({
  commissionLevel,
  referralId,
  rubyAmount,
}: IBranchManagementResponse) => {
  const rubyAmountFormatted = formatCommaAndDotForBalance(rubyAmount);
  const referralIdFormatted = formatTrxId(referralId);
  const commissionLevelFormatted = `F${commissionLevel}`;

  return (
    <div className="my-2 font-garamond font-semibold">
      <div className="flex w-full items-center justify-between">
        <div className="flex flex-col items-center justify-center">
          <span className="rounded border-2 border-solid border-[#68B684] bg-[#E1F0E6] px-2 py-0.5 text-[#55966C]">
            {commissionLevelFormatted}
          </span>
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-[#0D49AA]">ID cấp dưới</span>
          <span className="text-sm">{referralIdFormatted}</span>
        </div>
        <div className="flex flex-col justify-center">
          <div className="inline-flex items-center gap-1 text-[#0D49AA]">
            <span className="whitespace-nowrap">Hoa Hồng</span>
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
              alt="icon"
              width={14}
              height={14}
            />
          </div>
          <span className="text-sm">{rubyAmountFormatted}</span>
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-[#0D49AA]">Xem chi tiết</span>
          <span className="cursor-pointer text-end underline">Xem</span>
        </div>
      </div>
    </div>
  );
};

export default MobileTableBranchManagementContent;
