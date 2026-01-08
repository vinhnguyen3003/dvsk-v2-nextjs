import { useMemo } from "react";
import { format } from "date-fns";
import { TableCell, TableRow } from "@/components/ui/Table";
import { DD_MM_YYYY_HH_MM } from "@/constants/datetime";
import { IInvitationHistoryResponse } from "@/types/profile";

const TableInvitationHistoryContent = ({
  username,
  createdAt,
}: IInvitationHistoryResponse) => {
  const time = useMemo(
    () => format(new Date(createdAt), DD_MM_YYYY_HH_MM),
    [createdAt],
  );

  return (
    <TableRow className="border-b bg-[#F4F4ED] hover:bg-slate-100">
      <TableCell className="flex items-center justify-center gap-2 p-4 text-lg">
        {username}
      </TableCell>

      <TableCell className="p-4 text-lg">{time}</TableCell>
    </TableRow>
  );
};

export default TableInvitationHistoryContent;
