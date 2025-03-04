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
    <div className="mx-auto mt-44 px-4 md:mx-12 md:mt-auto">
      <Table className="mt-4 h-auto w-full border-collapse text-center text-base md:h-[695px] md:w-[1600px]">
        <TableRewardHistoryHeader />
        <TableRewardHistoryBody currentItems={data} />
      </Table>
    </div>
  );
};

export default TableRewardHistory;
