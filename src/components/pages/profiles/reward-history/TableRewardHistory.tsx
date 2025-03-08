"use client";
import { Table } from "@/components/ui/Table";
import TableRewardHistoryHeader from "./TableRewardHistoryHeader";
import TableRewardHistoryBody from "./TableRewardHistoryBody";
import ReactPaginate from "react-paginate";
import { useEffect, useState } from "react";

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
  itemsPerPage = 5,
}: TableRewardHistoryProps) => {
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
      <Table className="mt-4 h-auto w-full border-collapse text-center text-base xl:h-full xl:w-full">
        <TableRewardHistoryHeader />
        <TableRewardHistoryBody currentItems={currentItems} />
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

export default TableRewardHistory;
