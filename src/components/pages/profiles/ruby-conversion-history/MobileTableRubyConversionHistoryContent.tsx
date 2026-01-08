import { format } from "date-fns";
import Image from "next/image";

import CopyButton from "@/components/commons/CopyButton";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { DD_MM_YYYY_HH_MM } from "@/constants/datetime";
import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import { IDepositRubyHistoryResponse } from "@/types/profile";
import { cn, generateCurrencyDisplayName } from "@/utils";
import { formatCommaAndDotForBalance, formatTrxId } from "@/utils/format";
import Link from "next/link";
import { generateScanUrl } from "@/utils/web3";

const MobileTableRubyConversionHistoryContent = ({
  txHash,
  fromNetwork,
  amount,
  topupAmount,
  createdAt,
  status,
  currency,
}: IDepositRubyHistoryResponse) => {
  const txHashFormatted = formatTrxId(txHash);
  const amountWVPCFormatted = formatCommaAndDotForBalance(amount);
  const amountTopUpFormatted = formatCommaAndDotForBalance(topupAmount);
  const timeFormatted = format(new Date(createdAt), DD_MM_YYYY_HH_MM);
  const scanUrl = generateScanUrl(fromNetwork, txHash);

  return (
    <div className="rounded-lg border p-2">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-[#0D49AA]">Mã giao dịch</span>
        <span className="font-semibold text-[#0D49AA]">Thời gian</span>
      </div>
      <div className="flex items-center justify-between">
        <div className="mt-1 flex items-center justify-start">
          <span>{txHashFormatted} &ensp;</span>
          <CopyButton value={txHash} />
        </div>
        <span className="text-end text-gray-700">{timeFormatted}</span>
      </div>
      <div className="mt-4 flex items-center justify-between font-semibold">
        <span className="text-[#0D49AA]">
          Số lượng {generateCurrencyDisplayName(currency)}
        </span>
        <span className="text-[#0D49AA]">
          Số lượng &nbsp;
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="ruby"
            width={10}
            height={10}
            className="inline"
          />
        </span>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <span className="text-gray-700">{amountWVPCFormatted}</span>
        <span className="text-gray-700">{amountTopUpFormatted}</span>
      </div>
      <div className="mt-4 flex items-center justify-between font-semibold">
        <span className="font-garamond font-semibold text-[#0D49AA]">Mạng</span>
        <span className="font-garamond font-semibold text-[#0D49AA]">
          Trạng thái
        </span>
      </div>
      <div className="mt-1 flex items-center justify-between">
        <Link
          href={scanUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="uppercase text-blue-500 underline"
        >
          {fromNetwork}
        </Link>
        <span className={cn("text-gray-700", getStatusClass(status))}>
          {STATUS_MESSAGES[status]}
        </span>
      </div>
    </div>
  );
};

export default MobileTableRubyConversionHistoryContent;
