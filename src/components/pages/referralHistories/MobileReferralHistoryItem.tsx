import dayjs from "dayjs";
import { useMemo } from "react";

import CopyButton from "@/components/commons/CopyButton";
import { DD_MM_YYY_HH_MM } from "@/constants/datetime";
import { REFERRAL_PAYOUT_STATUS } from "@/constants/referralHistory";
import { IReferralHistoryItem } from "@/types/referralHistory";
import { formatCommaAndDotForBalance, formatHash } from "@/utils/format";
import { cn } from "@/utils";

const MobileReferralHistoryItem = ({
  history,
  id,
  lastIndexHistory,
}: {
  history: IReferralHistoryItem;
  id: number;
  lastIndexHistory: number;
}) => {
  const {
    payTxHash,
    rewardPercentage,
    amount,
    buyerId,
    giftboxId,
    status,
    updatedAt,
    currency,
  } = history;

  const formatedPayTxHash = formatHash(payTxHash as string, 4);

  const refRewardValue = formatCommaAndDotForBalance(
    amount * (rewardPercentage / 100),
  );
  const formatedBuyerId = formatHash(buyerId, 4);
  const formatedCreatedAt =
    updatedAt && dayjs(updatedAt).format(DD_MM_YYY_HH_MM);

  const renderPayoutStatus = useMemo(() => {
    switch (status) {
      case REFERRAL_PAYOUT_STATUS.IN_PROGRESS:
        return "Đang thanh toán";
      case REFERRAL_PAYOUT_STATUS.NOT_PAID:
        return "Chưa thanh toán";
      case REFERRAL_PAYOUT_STATUS.PAID:
        return "Đã thanh toán";

      default:
        return "Đã xảy ra lỗi";
    }
  }, [status]);

  return (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="w-auto text-sm font-bold text-[#000500]">{id}.</div>
        <div className="w-full">
          <div className="mb-6 grid grid-cols-3 items-center justify-between">
            <div className="flex flex-col gap-1 text-sm">
              <span className="whitespace-nowrap font-bold text-[#000500]">
                Mã giao dịch
              </span>
              <div className="flex items-center justify-start gap-2">
                <span>{formatedPayTxHash}</span>
                <CopyButton value={payTxHash} className="text-[#000500]" />
              </div>
            </div>

            <div className="ml-5 flex flex-col items-center justify-center gap-1 text-sm">
              <span className="whitespace-nowrap font-bold text-[#000500]">
                Hoa hồng (%)
              </span>
              <span>{rewardPercentage}</span>
            </div>

            <div className="flex flex-col gap-1 text-end text-sm">
              <span className="whitespace-nowrap font-bold text-[#000500]">
                Hôp quà số
              </span>
              <span>{giftboxId}</span>
            </div>
          </div>

          <div className="mb-6 grid grid-cols-2 items-center justify-between">
            <div className="flex flex-col gap-1 text-sm">
              <span className="whitespace-nowrap font-bold text-[#000500]">
                Hoa hồng ({currency})
              </span>
              <span>{refRewardValue}</span>
            </div>

            <div className="flex flex-col gap-1 text-end text-sm">
              <span className="whitespace-nowrap font-bold text-[#000500]">
                ID Người nhập
              </span>
              <div className="flex items-center justify-end gap-2">
                <span>{formatedBuyerId}</span>
                <CopyButton value={buyerId} className="text-[#000500]" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 items-center justify-between">
            <div className="flex flex-col gap-1 whitespace-nowrap text-sm">
              <span className="font-bold text-[#000500]">Trạng thái</span>
              <span>{renderPayoutStatus}</span>
            </div>

            <div className="flex flex-col gap-1 text-end text-sm">
              <span className="whitespace-nowrap font-bold text-[#000500]">
                Thời gian
              </span>
              <span>{formatedCreatedAt}</span>
            </div>
          </div>
        </div>
      </div>

      <hr
        className={cn(
          id > lastIndexHistory ? "hidden" : "block",
          "my-10 h-[1px] bg-[#879799]",
        )}
      />
    </>
  );
};

export default MobileReferralHistoryItem;
