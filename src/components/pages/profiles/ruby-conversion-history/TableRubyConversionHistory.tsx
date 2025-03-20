"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import TableRowEmpty from "@/components/commons/TableRowEmpty";
import TableRowSkeleton from "@/components/commons/TableRowSkeleton";
import { Table, TableBody } from "@/components/ui/Table";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import TableRubyConversionHistoryContent from "./TableRubyConversionHistoryContent";
import TableRubyConversionHistoryHeader from "./TableRubyConversionHistoryHeader";
import NoResultsDisplay from "../../commons/NoResultsDisplay";

const TableRubyConversionHistory = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
  // Redux
  const depositRubyHistoryRows = useAppSelector(
    (state) => state.profile.depositRubyHistory.rows,
  );
  const depositRubyHistoryTotal = useAppSelector(
    (state) => state.profile.depositRubyHistory.total,
  );
  const depositRubyHistoryLoading = useAppSelector(
    (state) => state.profile.depositRubyHistoryLoading,
  );

  const handleChangePage = (value: number) => {
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
    router.push(`${pathname}?offset=${newOffset}`, { scroll: true });
    setCurrPage(value);
  };

  useEffect(() => {
    const offset = searchParams.get("offset");
    if (offset) {
      setCurrPage(Number(offset) / DEFAULT_PAGE_SIZE + 1);
    }
  }, [searchParams]);

  return (
    <div className="flex flex-col">
      <Table className="mt-4 h-auto w-full border-collapse bg-white text-center text-base">
        <TableRubyConversionHistoryHeader />
        <TableBody>
          {depositRubyHistoryLoading ? (
            <TableRowSkeleton className="h-40" />
          ) : (
            <>
              {depositRubyHistoryRows?.length ? (
                depositRubyHistoryRows?.map((item) => (
                  <TableRubyConversionHistoryContent key={item?.id} {...item} />
                ))
              ) : (
                <TableRowEmpty cellClassName="p-0">
                  <NoResultsDisplay />
                </TableRowEmpty>
              )}
            </>
          )}
        </TableBody>
      </Table>
      <div className="mt-4 flex justify-center">
        <MainPagination
          currentPage={currPage}
          total={depositRubyHistoryTotal}
          handlePageChange={handleChangePage}
        />
      </div>
    </div>
  );
};

export default TableRubyConversionHistory;
