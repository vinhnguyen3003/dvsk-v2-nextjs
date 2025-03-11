import React from "react";
import { TableBody, TableRow, TableCell } from "@/components/ui/Table";
import CopyButton from "@/components/commons/CopyButton";

interface TableMilitaryCardBodyProps {
  currentItems: {
    TransactionCode: string;
    status: string;
    item: string;
    money: number;
    time: string;
  }[];
}

const TableMilitaryCardBody = ({
  currentItems,
}: TableMilitaryCardBodyProps) => {
  return (
    <TableBody className="bg-white">
      {currentItems.map((items) => (
        <TableRow
          key={items.TransactionCode}
          className="border-b text-center hover:bg-blue-50"
        >
          <TableCell className="p-4 text-lg">
            <span>{items.TransactionCode} &ensp;</span>
            <CopyButton value={items.TransactionCode} />
          </TableCell>
          <TableCell className="p-4 text-lg">{items.item}</TableCell>
          <TableCell className="p-4 text-lg">{items.money}</TableCell>
          <TableCell className="p-4 text-lg">{items.status}</TableCell>
          <TableCell className="p-4 text-lg">{items.time}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default TableMilitaryCardBody;
