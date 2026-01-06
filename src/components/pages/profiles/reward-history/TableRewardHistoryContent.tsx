import { format } from "date-fns";

import { TableCell, TableRow } from "@/components/ui/Table";
import { STATUS_MESSAGES } from "@/constants/message";
import { IRewardHistoryResponse } from "@/types/profile";
import { formatCommaAndDotForBalance } from "@/utils/format";
import { cn } from "@/utils";
import { getStatusClass, rewardTypeOptions } from "@/constants/profile";
import { EMPTY_DISPLAY_PATTERN } from "@/constants/commons";

const TableRewardHistoryBody = ({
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
  const timeFormatted = format(new Date(createdAt), "dd/MM/yyyy HH:mm:ss");
  const renderType = rewardTypeOptions.find(
    (item) => item.value === type,
  )?.label;
  const commissionPercentageFormatted = `${formatCommaAndDotForBalance(commissionPercentage * 100)}%`;

  return (
    <TableRow key={id} className="border-b bg-[#F4F4ED] hover:bg-slate-100">
      <TableCell className="flex items-center justify-start gap-1 p-4">
        {commissionBuyer?.username || EMPTY_DISPLAY_PATTERN}
      </TableCell>
      <TableCell className="p-4 text-center">
        <div className="inline-block rounded border-2 border-solid border-[#68B684] bg-[#E1F0E6] px-3 text-lg text-[#55966C]">
          {commissionLevel}
        </div>
      </TableCell>
      <TableCell className="p-4 text-center">
        <div className="inline-block rounded border-2 border-solid border-[#C61B27] bg-[#FBE5E6] px-3 text-lg text-[#D1434D]">
          {commissionPercentageFormatted}
        </div>
      </TableCell>
      <TableCell className="p-4 text-lg">{amountFormatted}</TableCell>
      <TableCell className="p-4 text-lg">{renderType}</TableCell>
      <TableCell className={cn("p-4 text-lg", getStatusClass(status))}>
        {STATUS_MESSAGES[status]}
      </TableCell>
      <TableCell className="p-4 text-end text-lg">{timeFormatted}</TableCell>
    </TableRow>
  );
};

export default TableRewardHistoryBody;
