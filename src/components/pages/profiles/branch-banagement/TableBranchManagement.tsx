"use client";
import { Table } from "@/components/ui/Table";
import TableBranchManagementHeader from "./TableBranchManagementHeader";
import TableBranchManagementBody from "./TableBranchManagementBody";

interface TableBranchManagementProps {
  data: {
    id: number;
    username: string;
    level: string;
    commission: number;
    inviteeId: string;
  }[];
}

const TableBranchManagement = ({ data }: TableBranchManagementProps) => {
  return (
    <Table className="mt-4 h-auto w-auto border-collapse text-center text-base md:w-[1600px]">
      <TableBranchManagementHeader />
      <TableBranchManagementBody currentItems={data} />
    </Table>
  );
};

export default TableBranchManagement;
