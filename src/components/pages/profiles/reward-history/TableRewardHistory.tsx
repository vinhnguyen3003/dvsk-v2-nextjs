"use client";
import { Table } from "@/components/ui/Table";
import TableRewardHistoryHeader from "./TableRewardHistoryHeader";
import TableRewardHistoryBody from "./TableRewardHistoryBody";

interface TableRewardHistoryProps {
  data: {
    id: number;
    level: string;
    commission: string;
    TransactionCode: string;
    amount: number;
    type: string;
    time: string;
  }[];
}

const TableRewardHistory = ({ data }: TableRewardHistoryProps) => {
  return (
    <div>
      <Table className="mt-4 h-auto w-full border-collapse text-center text-base xl:h-[695px] xl:w-full">
        <TableRewardHistoryHeader />
        <TableRewardHistoryBody currentItems={data} />
      </Table>
    </div>
  );
};

export default TableRewardHistory;
