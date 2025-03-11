import React from "react";
import { TableBody, TableRow, TableCell } from "@/components/ui/Table";
import CopyButton from "@/components/commons/CopyButton";

interface TableBodyProps {
  currentItems: {
    id: number;
    username: string;
    inviteeId: string;
    time: string;
  }[];
}

const TableInvitationHistoryBody = ({ currentItems }: TableBodyProps) => {
  return (
    <TableBody className="bg-[#F4F4ED]">
      {currentItems.map((item) => (
        <TableRow key={item.id} className="border-b hover:bg-blue-50">
          <TableCell className="p-4 text-lg">
            <span>{item.inviteeId} &ensp;</span>
            <CopyButton value={item.inviteeId} />
          </TableCell>
          <TableCell className="p-4 text-lg">{item.time}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default TableInvitationHistoryBody;
