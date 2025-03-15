"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import TableRowEmpty from "@/components/commons/TableRowEmpty";
import TableRowSkeleton from "@/components/commons/TableRowSkeleton";
import { Table, TableBody } from "@/components/ui/Table";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import TableInvitationHistoryContent from "./TableInvitationHistoryContent";
import TableInvitationHistoryHeader from "./TableInvitationHistoryHeader";
import NoResultsDisplay from "../../commons/NoResultsDisplay";

const TableInvitationHistory = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
  // Redux
  const rows = useAppSelector((state) => state.profile.invitationHistory.rows);
  const total = useAppSelector(
    (state) => state.profile.invitationHistory.total,
  );
  const invitationHistoryLoading = useAppSelector(
    (state) => state.profile.invitationHistoryLoading,
  );

  useEffect(() => {
    const offset = searchParams.get("offset");
    const parsedOffset = Number(offset) || 0;
    const newPage = Math.max(
      1,
      Math.floor(parsedOffset / DEFAULT_PAGE_SIZE) + 1,
    );
    setCurrPage(newPage);
  }, [searchParams]);

  const handleChangePage = (value: number) => {
    setCurrPage(value);
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
    router.push(`${pathname}?offset=${newOffset}`, { scroll: false });
  };

  return (
    <div className="h-auto w-full">
      <Table className="mt-4 w-full border-collapse text-center text-base">
        <TableInvitationHistoryHeader />
        <TableBody className="bg-[#F4F4ED]">
          {invitationHistoryLoading ? (
            <TableRowSkeleton className="h-20" />
          ) : (
            <>
              {rows?.length ? (
                rows?.map((item) => (
                  <TableInvitationHistoryContent key={item.userId} {...item} />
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

      <MainPagination
        currentPage={currPage}
        total={total}
        handlePageChange={handleChangePage}
      />
    </div>
  );
};

export default TableInvitationHistory;
