import React from "react";
import { TableBody, TableRow, TableCell } from "@/components/ui/Table";
import CopyButton from "@/components/commons/CopyButton";

interface TableRewardHistoryBodyProps {
  currentItems: {
    id: number;
    level: string;
    commission: string;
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
          <TableCell className="p-4 text-center text-lg text-[#55966C]">
            <div className="inline-block h-[37px] w-[50px] border-2 border-solid border-[#68B684] bg-[#E1F0E6]">
              {item.level}
            </div>
          </TableCell>
          <TableCell className="p-4 text-center text-lg text-[#D1434D]">
            <div className="inline-block h-[37px] w-[50px] border-2 border-solid border-[#C61B27] bg-[#FBE5E6]">
              {item.commission}
            </div>
          </TableCell>
          <TableCell className="p-4 text-lg">
            <span className="flex flex-row">
              {item.TransactionCode} &ensp;
              <CopyButton value={item.TransactionCode} />
            </span>
          </TableCell>
          <TableCell className="p-4 text-lg">{item.amount}</TableCell>
          <TableCell className="p-4 text-lg">{item.type}</TableCell>
          <TableCell className="p-4 text-lg">{item.time}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default TableRewardHistoryBody;
