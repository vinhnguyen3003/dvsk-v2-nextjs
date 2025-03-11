"use client";
import { useState, useMemo } from "react";
import { Table } from "@/components/ui/Table";
import TableBranchManagementHeader from "./TableRubyConversionHistoryHeader";
import TableBranchManagementBody from "./TableRubyConversionHistoryBody";
import MainPagination from "@/components/commons/Pagination";

interface TableBranchManagementProps {
  data: {
    transactionCode: string;
    network: number;
    numberWVPC: number;
    numberRuby: number;
    status: string;
    time: string;
  }[];
  itemsPerPage?: number;
}

const TableRubyConversionHistory = ({
  data,
  itemsPerPage = 5, // Default items per page is 10
}: TableBranchManagementProps) => {
  const [currentPage, setCurrentPage] = useState(1);
  const totalItems = useMemo(() => data.length, [data]);

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentDisplayedItems = useMemo(
    () => data.slice(indexOfFirstItem, indexOfLastItem),
    [data, indexOfFirstItem, indexOfLastItem],
  );

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div className="flex flex-col">
      <Table className="mt-4 h-auto w-auto border-collapse text-center text-base md:w-[1600px]">
        <TableBranchManagementHeader />
        <TableBranchManagementBody currentItems={currentDisplayedItems} />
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

export default TableRubyConversionHistory;
