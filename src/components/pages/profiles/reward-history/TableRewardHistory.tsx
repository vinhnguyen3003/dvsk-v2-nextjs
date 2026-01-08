"use client";

import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import TableRowEmpty from "@/components/commons/TableRowEmpty";
import TableRowSkeleton from "@/components/commons/TableRowSkeleton";
import { Table, TableBody } from "@/components/ui/Table";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import useQueryParams from "@/hooks/useQueryParams";
import NoResultsDisplay from "../../commons/NoResultsDisplay";
import TableRewardHistoryContent from "./TableRewardHistoryContent";
import TableRewardHistoryHeader from "./TableRewardHistoryHeader";

const TableRewardHistory = () => {
  const { queryParams, setQuery } = useQueryParams();
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
  // Redux
  const rows = useAppSelector((state) => state.profile.rewardHistory.rows);
  const total = useAppSelector((state) => state.profile.rewardHistory.total);
  const depositRubyHistoryLoading = useAppSelector(
    (state) => state.profile.rewardHistoryLoading,
  );

  const handleChangePage = (value: number) => {
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
    setQuery("offset", String(newOffset));
    setCurrPage(value);
  };

  useEffect(() => {
    const offset = queryParams.get("offset");
    if (offset) {
      setCurrPage(Number(offset) / DEFAULT_PAGE_SIZE + 1);
      return;
    }

    setCurrPage(1);
  }, [queryParams]);

  return (
    <div>
      <Table className="h-auto w-full border-collapse text-center text-base xl:h-full xl:w-full">
        <TableRewardHistoryHeader />
        <TableBody>
          {depositRubyHistoryLoading ? (
            <TableRowSkeleton className="h-20" />
          ) : rows?.length ? (
            <>
              {rows.map((item) => (
                <TableRewardHistoryContent key={item.id} {...item} />
              ))}
            </>
          ) : (
            <TableRowEmpty cellClassName="p-0">
              <NoResultsDisplay />
            </TableRowEmpty>
          )}
        </TableBody>
      </Table>
      <div className="mt-4 flex justify-center">
        <MainPagination
          currentPage={currPage}
          total={total}
          handlePageChange={handleChangePage}
        />
      </div>
    </div>
  );
};

export default TableRewardHistory;
