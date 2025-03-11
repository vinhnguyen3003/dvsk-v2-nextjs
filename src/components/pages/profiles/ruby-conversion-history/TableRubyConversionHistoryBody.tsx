"use client";
import CopyButton from "@/components/commons/CopyButton";
import { TableBody, TableRow, TableCell } from "@/components/ui/Table";

interface TableBodyProps {
  currentItems: {
    transactionCode: string;
    network: number;
    numberWVPC: number;
    numberRuby: number;
    status: string;
    time: string;
  }[];
}

const getStatusClass = (status: string) => {
  switch (status.toLowerCase()) {
    case "đã nhận":
      return "text-green-600";
    case "thất bại":
      return "text-red-600";
    case "đang chờ":
      return "text-black";
    default:
      return "";
  }
};

const TableRubyConversionHistoryBody = ({ currentItems }: TableBodyProps) => {
  return (
    <TableBody className="bg-white">
      {currentItems.map((item) => (
        <TableRow
          key={item.transactionCode}
          className="border-b hover:bg-blue-50"
        >
          <TableCell className="flex p-4 text-lg">
            <span>{item.transactionCode} &ensp;</span>
            <CopyButton value={item.transactionCode} />
          </TableCell>
          <TableCell className="p-4 text-lg">{item.network}</TableCell>
          <TableCell className="p-4 text-lg">{item.numberWVPC}</TableCell>
          <TableCell className="p-4 text-lg">{item.numberRuby}</TableCell>
          <TableCell
            className={`p-4 text-lg ${getStatusClass(item.status.trim().toLowerCase())}`}
          >
            {item.status}
          </TableCell>
          <TableCell className="p-4 text-lg">{item.time}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  );
};

export default TableRubyConversionHistoryBody;
