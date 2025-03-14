import React from "react";
import { format } from "date-fns";

import { TableRow, TableCell } from "@/components/ui/Table";
import CopyButton from "@/components/commons/CopyButton";
import { IRewardHistoryResponse } from "@/types/profile";
import { formatCommaAndDotForBalance } from "@/utils/format";

const TableRewardHistoryBody = ({
  id,
  commissionLevel,
  commissionPercentage,
  rewardUserId,
  amount,
  type,
  createdAt,
}: IRewardHistoryResponse) => {
  const amountFormatted = formatCommaAndDotForBalance(amount);
  const timeFormatted = format(new Date(createdAt), "dd/MM/yyyy HH:mm:ss");

  return (
    <TableRow key={id} className="border-b hover:bg-blue-50">
      <TableCell className="p-4 text-lg">{id}</TableCell>
      <TableCell className="p-4 text-center text-lg text-[#55966C]">
        <div className="inline-block h-[37px] w-[50px] border-2 border-solid border-[#68B684] bg-[#E1F0E6]">
          {commissionLevel}
        </div>
      </TableCell>
      <TableCell className="p-4 text-center text-lg text-[#D1434D]">
        <div className="inline-block h-[37px] w-[50px] border-2 border-solid border-[#C61B27] bg-[#FBE5E6]">
          {commissionPercentage}
        </div>
      </TableCell>
      <TableCell className="p-4 text-lg">
        <span>{rewardUserId} &ensp;</span>
        <CopyButton value={rewardUserId} />
      </TableCell>
      <TableCell className="p-4 text-lg">{amountFormatted}</TableCell>
      <TableCell className="p-4 text-lg">{type}</TableCell>
      <TableCell className="p-4 text-lg">{timeFormatted}</TableCell>
    </TableRow>
  );
};

export default TableRewardHistoryBody;
