"use client";
import { TableBody, TableRow, TableCell } from "@/components/ui/Table";
import { Copy } from "lucide-react";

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

const copyToClipboard = (text: string) => {
  navigator.clipboard.writeText(text).then(() => {
    alert("Mã giao dịch đã được sao chép!");
  });
};

const TableRubyConversionHistoryBody = ({ currentItems }: TableBodyProps) => {
  return (
    <TableBody className="bg-white">
      {currentItems.map((item) => (
        <TableRow
          key={item.transactionCode}
          className="border-b hover:bg-blue-50"
        >
          <TableCell className="p-4 text-lg">
            <span>
              {item.transactionCode} &ensp;
              <button onClick={() => copyToClipboard(item.transactionCode)}>
                <Copy></Copy>
              </button>
            </span>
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
