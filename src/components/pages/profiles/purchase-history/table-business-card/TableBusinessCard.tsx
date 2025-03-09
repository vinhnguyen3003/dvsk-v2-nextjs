"use client";
import { Table } from "@/components/ui/Table";

import ReactPaginate from "react-paginate";
import { useEffect, useState } from "react";
import TableBusinessCardHeader from "./TableBusinessCardHeader";
import TableBusinessCardBody from "./TableBusinessCardBody";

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
//thương nhân (em quên xóa anh nhắc lại dùm em)
const TableBusinessCard = ({
  data,
  itemsPerPage = 5,
}: TableBusinessCardProps) => {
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
      <Table className="mt-4 h-full w-full border-collapse overflow-hidden rounded-md text-center text-base">
        <TableBusinessCardHeader />
        <TableBusinessCardBody currentItems={currentItems} />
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

export default TableBusinessCard;
