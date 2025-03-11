"use client";

import React, { useState, useEffect, useMemo } from "react";
import { Table } from "@/components/ui/Table";
import TableInvitationHistoryHeader from "./TableInvitationHistoryHeader";
import TableInvitationHistoryBody from "./TableInvitationHistoryBody";
import MainPagination from "@/components/commons/Pagination";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";

interface TableProps {
  data: { id: number; username: string; inviteeId: string; time: string }[];
  itemsPerPage?: number;
}

const TableInvitationHistory = ({
  data,
  itemsPerPage = DEFAULT_PAGE_SIZE,
}: TableProps) => {
  const [currentItems, setCurrentItems] = useState<
    { id: number; username: string; inviteeId: string; time: string }[]
  >([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(itemsPerPage);

  const totalItems = useMemo(() => data.length, [data]);

  useEffect(() => {
    const offset = (currentPage - 1) * pageSize;
    const paginatedItems = data.slice(offset, offset + pageSize);
    setCurrentItems(paginatedItems);
  }, [currentPage, data, pageSize]);

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
  };

  return (
    <div className="h-auto w-full">
      <Table className="mt-4 w-full border-collapse text-center text-base">
        <TableInvitationHistoryHeader />
        <TableInvitationHistoryBody currentItems={currentItems} />
      </Table>

      <MainPagination
        currentPage={currentPage}
        total={totalItems}
        pageSize={pageSize}
        handlePageChange={handlePageChange}
      />
    </div>
  );
};

export default TableInvitationHistory;
