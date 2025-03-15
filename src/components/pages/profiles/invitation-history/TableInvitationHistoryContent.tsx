import CopyButton from "@/components/commons/CopyButton";
import { TableCell, TableRow } from "@/components/ui/Table";
import { DD_MM_YYY_HH_MM } from "@/constants/datetime";
import { IInvitationHistoryResponse } from "@/types/profile";
import { formatTrxId } from "@/utils/format";
import { format } from "date-fns";

const TableInvitationHistoryContent = ({
  userId,
  createdAt,
}: IInvitationHistoryResponse) => {
  const time = format(new Date(createdAt), DD_MM_YYY_HH_MM);
  const userIdFormatted = formatTrxId(userId);

  return (
    <TableRow key={userId} className="border-b hover:bg-blue-50">
      <TableCell className="p-4 text-lg">
        <span>{userIdFormatted} &ensp;</span>
        <CopyButton value={userId} />
      </TableCell>
      <TableCell className="p-4 text-lg">{time}</TableCell>
    </TableRow>
  );
};

export default TableInvitationHistoryContent;
