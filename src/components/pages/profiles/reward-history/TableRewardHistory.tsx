"use client";
import { useEffect, useState, useMemo } from "react";
import { Table } from "@/components/ui/Table";
import TableRewardHistoryHeader from "./TableRewardHistoryHeader";
import TableRewardHistoryBody from "./TableRewardHistoryBody";
import MainPagination from "@/components/commons/Pagination";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";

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
  itemsPerPage?: number;
}

const TableRewardHistory = ({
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
      <Table className="mt-4 h-auto w-full border-collapse text-center text-base xl:h-full xl:w-full">
        <TableRewardHistoryHeader />
        <TableRewardHistoryBody currentItems={currentItems} />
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

export default TableRewardHistory;
