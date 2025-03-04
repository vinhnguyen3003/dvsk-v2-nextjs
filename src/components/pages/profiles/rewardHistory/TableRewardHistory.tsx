"use client";
import { Table } from "@/components/ui/Table";
import TableRewardHistoryHeader from "./TableRewardHistoryHeader";
import TableRewardHistoryBody from "./TableRewardHistoryBody";

interface TableRewardHistoryProps {
  data: {
    id: number;
    level: string;
    commission: number;
    TransactionCode: string;
    amount: number;
    type: string;
    time: string;
  }[];
}

const TableRewardHistory = ({ data }: TableRewardHistoryProps) => {
  return (
    <Table className="mt-4 w-full border-collapse text-center text-base">
      <TableRewardHistoryHeader />
      <TableRewardHistoryBody currentItems={data} />
    </Table>
  );
};

export default TableRewardHistory;
