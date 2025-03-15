"use client";

import { TableCell, TableRow } from "@/components/ui/Table";
import { IBranchManagementResponse } from "@/types/profile";
import { formatCommaAndDotForBalance, formatTrxId } from "@/utils/format";

const TableBranchManagementContent = ({
  commissionLevel,
  referralId,
  rubyAmount,
}: IBranchManagementResponse) => {
  const rubyAmountFormatted = formatCommaAndDotForBalance(rubyAmount);
  const referralIdFormatted = formatTrxId(referralId);
  const commissionLevelFormatted = `F${commissionLevel}`;

  return (
    <TableRow className="border-b hover:bg-blue-50">
      <TableCell className="p-4 text-lg">
        <div className="inline-block h-[37px] w-[50px] rounded border-2 border-solid border-[#68B684] bg-[#E1F0E6] text-[#55966C]">
          {commissionLevelFormatted}
        </div>
      </TableCell>
      <TableCell className="p-4 text-lg">{referralIdFormatted}</TableCell>
      <TableCell className="p-4 text-lg">{rubyAmountFormatted}</TableCell>
      <TableCell className="inline-block cursor-pointer p-4 text-lg underline hover:text-[#0d49aa]">
        View
      </TableCell>
    </TableRow>
  );
};

export default TableBranchManagementContent;
