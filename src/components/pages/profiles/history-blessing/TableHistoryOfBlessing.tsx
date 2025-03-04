import React, { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";
import { Table } from "@/components/ui/Table";
import TableHistoryOfBlessingHeader from "./TableHistoryOfBlessingHeader";
import TableHistoryOfBlessingBody from "./TableHistoryOfBlessingBody";

interface TableHistoryOfBlessingProps {
  data: { id: number; amount: number; status: string; time: string }[];
  itemsPerPage?: number;
}

const TableHistoryOfBlessing = ({
  data,
  itemsPerPage = 10,
}: TableHistoryOfBlessingProps) => {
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
    <div className="md:px-20">
      <Table className="w-full border-collapse text-center text-base md:mt-4">
        <TableHistoryOfBlessingHeader />
        <TableHistoryOfBlessingBody currentItems={currentItems} />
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

export default TableHistoryOfBlessing;
