"use client";
import { Table } from "@/components/ui/Table";
import ReactPaginate from "react-paginate";
import { useEffect, useState } from "react";
import TableBranchManagementHeader from "./TableBranchManagementHeader";
import TableBranchManagementBody from "./TableBranchManagementBody";

interface TableBranchManagementProps {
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
  itemsPerPage = 5,
}: TableBranchManagementProps) => {
  const [currentItems, setCurrentItems] = useState(data.slice(0, itemsPerPage));
  const [pageCount, setPageCount] = useState(
    Math.ceil(data.length / itemsPerPage),
  );
  const [itemOffset, setItemOffset] = useState(0);

  useEffect(() => {
    const endOffset = itemOffset + itemsPerPage;
    setCurrentItems(data.slice(itemOffset, endOffset));
    setPageCount(Math.ceil(data.length / itemsPerPage));
  }, [itemOffset, itemsPerPage, data]);

  const handlePageClick = (event: { selected: number }) => {
    const newOffset = (event.selected * itemsPerPage) % data.length;
    setItemOffset(newOffset);
  };
  return (
    <div>
      <Table className="mt-4 h-auto w-full border-collapse text-center text-base">
        <TableBranchManagementHeader />
        <TableBranchManagementBody currentItems={currentItems} />
      </Table>
      <ReactPaginate
        breakLabel="..."
        nextLabel="next >"
        onPageChange={handlePageClick}
        pageRangeDisplayed={5}
        pageCount={pageCount}
        previousLabel="< previous"
        renderOnZeroPageCount={null}
        containerClassName="flex justify-center mt-4"
        pageClassName="px-4 py-2 mx-1 border rounded"
        previousClassName="px-4 py-2 mx-1 border rounded"
        nextClassName="px-4 py-2 mx-1 border rounded"
        activeClassName="bg-blue-500 text-white"
        disabledClassName="opacity-50 cursor-not-allowed"
      />
    </div>
  );
};

export default TableBranchManagement;
