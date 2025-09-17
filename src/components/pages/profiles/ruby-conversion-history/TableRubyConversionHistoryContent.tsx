"use client";

import { format } from "date-fns";
import { LinkIcon } from "lucide-react";
import Link from "next/link";

import CopyButton from "@/components/commons/CopyButton";
import { TableCell, TableRow } from "@/components/ui/Table";
import { DD_MM_YYYY_HH_MM } from "@/constants/datetime";
import { STATUS_MESSAGES } from "@/constants/message";
import { getStatusClass } from "@/constants/profile";
import { IDepositRubyHistoryResponse } from "@/types/profile";
import { cn } from "@/utils";
import { formatCommaAndDotForBalance, formatTrxId } from "@/utils/format";
import { generateScanUrl } from "@/utils/web3";

const TableRubyConversionHistoryContent = ({
  txHash,
  fromNetwork,
  amount,
  topupAmount,
  createdAt,
  status,
}: IDepositRubyHistoryResponse) => {
  const txHashFormatted = formatTrxId(txHash);
  const amountWVPCFormatted = formatCommaAndDotForBalance(amount);
  const amountTopUpFormatted = formatCommaAndDotForBalance(topupAmount);
  const timeFormatted = format(new Date(createdAt), DD_MM_YYYY_HH_MM);
  const scanUrl = generateScanUrl(fromNetwork, txHash);

  return (
    <TableRow className="border-b bg-[#F4F4ED] hover:bg-slate-100">
      <TableCell className="flex items-center justify-center whitespace-nowrap p-4 text-lg">
        <span>{txHashFormatted} &ensp;</span>
        <CopyButton value={txHash} />
      </TableCell>
      <TableCell className="p-4 text-lg uppercase">{fromNetwork}</TableCell>
      <TableCell className="p-4 text-lg">{amountWVPCFormatted}</TableCell>
      <TableCell className="p-4 text-lg">{amountTopUpFormatted}</TableCell>
      <TableCell
        className={cn("whitespace-nowrap p-4 text-lg", getStatusClass(status))}
      >
        {STATUS_MESSAGES[status]}
      </TableCell>
      <TableCell className="whitespace-nowrap p-4 text-lg">
        {timeFormatted}
      </TableCell>
      <TableCell className="p-4 text-lg">
        <Link
          href={scanUrl}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex w-full items-center justify-center text-blue-500 underline"
        >
          <LinkIcon />
        </Link>
      </TableCell>
    </TableRow>
  );
};

export default TableRubyConversionHistoryContent;
