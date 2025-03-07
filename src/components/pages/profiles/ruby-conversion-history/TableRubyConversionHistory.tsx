"use client";
import { Table } from "@/components/ui/Table";
import TableBranchManagementHeader from "./TableRubyConversionHistoryHeader";
import TableBranchManagementBody from "./TableRubyConversionHistoryBody";

interface TableBranchManagementProps {
  data: {
    transactionCode: string;
    network: number;
    numberWVPC: number;
    numberRuby: number;
    status: string;
    time: string;
  }[];
}

const TableRubyConversionHistory = ({ data }: TableBranchManagementProps) => {
  return (
    <Table className="mt-4 h-auto w-auto border-collapse text-center text-base md:w-[1600px]">
      <TableBranchManagementHeader />
      <TableBranchManagementBody currentItems={data} />
    </Table>
  );
};

export default TableRubyConversionHistory;
