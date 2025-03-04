import React from "react";
import { TableBody, TableRow, TableCell } from "@/components/ui/Table";

interface TableRewardHistoryBodyProps {
  currentItems: {
    id: number;
    level: string;
    commission: number;
    TransactionCode: string;
    amount: number;
    type: string;
    time: string;
  }[];
}

const TableRewardHistoryBody = ({
  currentItems,
}: TableRewardHistoryBodyProps) => {
  return (
    <TableBody className="bg-white">
      {currentItems.map((item) => (
        <TableRow key={item.id} className="border-b hover:bg-blue-50">
          <TableCell className="p-4 text-lg">{item.id}</TableCell>
          <TableCell className="p-4 text-lg">{item.level}</TableCell>
          <TableCell className="p-4 text-lg">{item.commission}</TableCell>
          <TableCell className="p-4 text-lg">{item.TransactionCode}</TableCell>
          <TableCell className="p-4 text-lg">{item.amount}</TableCell>
          <TableCell className="p-4 text-lg">{item.type}</TableCell>
          <TableCell className="p-4 text-lg">{item.time}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default TableRewardHistoryBody;
