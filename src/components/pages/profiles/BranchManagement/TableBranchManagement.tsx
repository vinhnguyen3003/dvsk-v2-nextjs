//TableBranchManagement.tsx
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
    <Table>
      <TableBranchManagementHeader />
      <TableBranchManagementBody currentItems={data} />
    </Table>
  );
};

export default TableBranchManagement;
