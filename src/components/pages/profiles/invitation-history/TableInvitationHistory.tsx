"use client";

import React, { useState, useEffect } from "react";
import ReactPaginate from "react-paginate";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/Table";

interface TableProps {
  data: { id: number; username: string; inviteeId: string; time: string }[];
  itemsPerPage?: number;
}

const TableInvitationHistory = ({ data, itemsPerPage = 10 }: TableProps) => {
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
      <Table className="mt-4 w-full border-collapse text-base">
        <TableHeader className="bg-blue-100">
          <TableRow>
            <TableHead className="p-4 text-left text-lg font-bold text-blue-600">
              ID
            </TableHead>
            <TableHead className="p-4 text-left text-lg font-bold text-blue-600">
              Username
            </TableHead>
            <TableHead className="p-4 text-left text-lg font-bold text-blue-600">
              ID Cấp dưới
            </TableHead>
            <TableHead className="p-4 text-left text-lg font-bold text-blue-600">
              Thời gian
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {currentItems.map((item) => (
            <TableRow key={item.id} className="border-b hover:bg-blue-50">
              <TableCell className="p-4 text-lg">{item.id}</TableCell>
              <TableCell className="p-4 text-lg">{item.username}</TableCell>
              <TableCell className="p-4 text-lg">{item.inviteeId}</TableCell>
              <TableCell className="p-4 text-lg">{item.time}</TableCell>
            </TableRow>
          ))}
        </TableBody>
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

export default TableInvitationHistory;
