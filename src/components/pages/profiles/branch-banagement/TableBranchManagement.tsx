"use client";
import { Table } from "@/components/ui/Table";
import { useEffect, useState, useMemo } from "react";
import MainPagination from "@/components/commons/Pagination";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import TableBranchManagementHeader from "./TableBranchManagementHeader";
import TableBranchManagementBody from "./TableBranchManagementBody";

interface TableRewardHistoryProps {
  data: {
    id: number;
    level: string;
    commission: number;
    inviteeId: string;
  }[];
  itemsPerPage?: number;
}

const TableBranchManagement = ({
  data,
  itemsPerPage = DEFAULT_PAGE_SIZE,
}: TableRewardHistoryProps) => {
  const [currentItems, setCurrentItems] = useState(data.slice(0, itemsPerPage));
  const [currentPage, setCurrentPage] = useState(1);
  const totalItems = useMemo(() => data.length, [data]);

  useEffect(() => {
    const offset = (currentPage - 1) * itemsPerPage;
    const endOffset = offset + itemsPerPage;
    setCurrentItems(data.slice(offset, endOffset));
  }, [currentPage, itemsPerPage, data]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <Table className="mt-4 h-auto w-full border-collapse text-center text-base">
        <TableBranchManagementHeader />
        <TableBranchManagementBody currentItems={currentItems} />
      </Table>
      <div className="mt-4 flex justify-center">
        <MainPagination
          currentPage={currentPage}
          total={totalItems}
          pageSize={itemsPerPage}
          handlePageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default TableBranchManagement;
