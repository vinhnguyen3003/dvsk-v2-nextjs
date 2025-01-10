import dayjs from "dayjs";
import { useMemo } from "react";

import CopyButton from "@/components/commons/CopyButton";
import { TableCell, TableRow } from "@/components/ui/Table";
import { DD_MM_YYY_HH_MM } from "@/constants/datetime";
import { REFERRAL_PAYOUT_STATUS } from "@/constants/referralHistory";
import { IReferralHistoryItem } from "@/types/referralHistory";
import { formatCommaAndDotForBalance, formatHash } from "@/utils/format";

const ReferralHistoryTableItem = ({
  history,
  id,
}: {
  history: IReferralHistoryItem;
  id: number;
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

  const formatedCreatedAt =
    updatedAt && dayjs(updatedAt).format(DD_MM_YYY_HH_MM);

  const formatedPayTxHash = formatHash(payTxHash as string, 6);

  const refRewardValue = formatCommaAndDotForBalance(
    amount * (rewardPercentage / 100),
  );

  const formatedBuyerId = formatHash(buyerId, 6);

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
    <TableRow>
      <TableCell className="p-4 text-center">{id}</TableCell>
      <TableCell className="flex items-center justify-center gap-2 p-4">
        <span>{formatedPayTxHash}</span>
        <CopyButton value={payTxHash} className="text-[#000500]" />
      </TableCell>
      <TableCell className="p-4 text-center">{rewardPercentage}</TableCell>
      <TableCell className="flex items-center justify-center gap-2 p-4">
        <p> {refRewardValue}</p>
        <p>({currency})</p>
      </TableCell>
      <TableCell className="p-4">
        <div className="flex items-center justify-center gap-2">
          <span>{formatedBuyerId}</span>
          <CopyButton value={buyerId} className="text-[#000500]" />
        </div>
      </TableCell>
      <TableCell className="p-4 text-center">{giftboxId}</TableCell>
      <TableCell className="whitespace-nowrap p-4 text-center">
        {renderPayoutStatus}
      </TableCell>
      <TableCell className="whitespace-nowrap p-4 text-center">
        {formatedCreatedAt}
      </TableCell>
    </TableRow>
  );
};

export default ReferralHistoryTableItem;
