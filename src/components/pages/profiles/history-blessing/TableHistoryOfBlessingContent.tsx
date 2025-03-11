import { format } from "date-fns";

import { Skeleton } from "@/components/ui/Skeleton";
import { TableCell, TableRow } from "@/components/ui/Table";
import { DD_MM_YYYY_HH_MM } from "@/constants/datetime";
import { IDailyBlessingHistoryResponse } from "@/types/profile";
import { formatCommaAndDotForBalance } from "@/utils/format";

const TableHistoryOfBlessingContent = ({
  createdAt,
  amount,
  id,
}: IDailyBlessingHistoryResponse) => {
  const timeFormatted = format(new Date(createdAt), DD_MM_YYYY_HH_MM);
  const amountFormatted = formatCommaAndDotForBalance(amount);

  return (
    <TableRow key={id} className="border-b hover:bg-blue-50">
      <TableCell className="p-8 text-lg">{timeFormatted}</TableCell>
      <TableCell className="p-8 text-lg">{amountFormatted}</TableCell>
    </TableRow>
  );
};

export default TableHistoryOfBlessingContent;
