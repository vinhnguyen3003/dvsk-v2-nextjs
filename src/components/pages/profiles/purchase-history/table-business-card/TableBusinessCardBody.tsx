import React from "react";
import { TableBody, TableRow, TableCell } from "@/components/ui/Table";
import CopyButton from "@/components/commons/CopyButton";

interface TableBusinessCardBodyProps {
  currentItems: {
    TransactionCode: string;
    status: string;
    item: string;
    money: number;
    time: string;
  }[];
}

const TableBusinessCardBody = ({
  currentItems,
}: TableBusinessCardBodyProps) => {
  return (
    <TableBody className="bg-white">
      {currentItems.map((items) => (
        <TableRow
          key={items.TransactionCode}
          className="border-b text-center hover:bg-blue-50"
        >
          <TableCell className="p-4 text-lg">
            <div className="flex items-center">
              <span>{items.TransactionCode} &ensp;</span>
              <CopyButton value={items.TransactionCode} />
            </div>
          </TableCell>
          <TableCell className="p-4 text-lg">{items.item}</TableCell>
          <TableCell className="p-4 text-lg">{items.status}</TableCell>
          <TableCell className="p-4 text-lg">{items.time}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default TableBusinessCardBody;
