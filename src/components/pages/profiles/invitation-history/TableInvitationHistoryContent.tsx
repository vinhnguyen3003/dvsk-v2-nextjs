import { useMemo } from "react";
import { format } from "date-fns";
import CopyButton from "@/components/commons/CopyButton";
import { TableCell, TableRow } from "@/components/ui/Table";
import { DD_MM_YYYY_HH_MM } from "@/constants/datetime";
import { IInvitationHistoryResponse } from "@/types/profile";
import { formatTrxId } from "@/utils/format";

const TableInvitationHistoryContent = ({
  userId,
  createdAt,
}: IInvitationHistoryResponse) => {
  // Dùng useMemo để tránh tính toán lại không cần thiết
  const time = useMemo(
    () => format(new Date(createdAt), DD_MM_YYYY_HH_MM),
    [createdAt],
  );
  const userIdFormatted = useMemo(() => formatTrxId(userId), [userId]);

  return (
    <TableRow key={userId} className="border-b bg-[#F4F4ED] hover:bg-slate-100">
      <TableCell className="flex items-center justify-center gap-2 p-4 text-lg">
        <span>{userIdFormatted}</span>
        <CopyButton value={userId} />
      </TableCell>

      <TableCell className="p-4 text-lg">{time}</TableCell>
    </TableRow>
  );
};

export default TableInvitationHistoryContent;
