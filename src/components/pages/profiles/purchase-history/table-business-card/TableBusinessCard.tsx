"use client";
import { Table } from "@/components/ui/Table";
import { useEffect, useState, useMemo } from "react";
import TableBusinessCardHeader from "./TableBusinessCardHeader";
import TableBusinessCardBody from "./TableBusinessCardBody";
import MainPagination from "@/components/commons/Pagination";
import { DEFAULT_PAGE_SIZE_MOBILE } from "@/constants/commons";

interface TableBusinessCardProps {
  data: {
    TransactionCode: string;
    status: string;
    item: string;
    money: number;
    time: string;
  }[];
  itemsPerPage?: number;
}

const TableBusinessCard = ({
  data,
  itemsPerPage = DEFAULT_PAGE_SIZE_MOBILE,
}: TableBusinessCardProps) => {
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
      <Table className="mt-4 h-full w-full border-collapse overflow-hidden rounded-md text-center text-base">
        <TableBusinessCardHeader />
        <TableBusinessCardBody currentItems={currentItems} />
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

export default TableBusinessCard;
