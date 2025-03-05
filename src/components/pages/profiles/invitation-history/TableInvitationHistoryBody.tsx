import React from "react";
import { TableBody, TableRow, TableCell } from "@/components/ui/Table";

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
          <TableCell className="p-4 text-lg">{item.id}</TableCell>
          <TableCell className="p-4 text-lg">{item.username}</TableCell>
          <TableCell className="p-4 text-lg">{item.inviteeId}</TableCell>
          <TableCell className="p-4 text-lg">{item.time}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default TableInvitationHistoryBody;
