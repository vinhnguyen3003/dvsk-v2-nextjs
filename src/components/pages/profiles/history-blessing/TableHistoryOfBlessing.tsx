"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import TableRowSkeleton from "@/components/commons/TableRowSkeleton";
import { Table, TableBody } from "@/components/ui/Table";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import TableHistoryOfBlessingContent from "./TableHistoryOfBlessingContent";
import TableHistoryOfBlessingHeader from "./TableHistoryOfBlessingHeader";
import NoResultsDisplay from "../../commons/NoResultsDisplay";
import TableRowEmpty from "@/components/commons/TableRowEmpty";

const TableHistoryOfBlessing = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
  // Redux
  const blessingHistory = useAppSelector(
    (state) => state.profile.blessingHistory,
  );
  const blessingHistoryLoading = useAppSelector(
    (state) => state.profile.blessingHistoryLoading,
  );
  const { rows, total } = blessingHistory;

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
  }, [currPage, searchParams]);

  return (
    <>
      <div className="my-4 w-full">
        <Table className="w-full border-collapse text-center text-base">
          <TableHistoryOfBlessingHeader />
          <TableBody className="bg-white">
            {rows?.length ? (
              <>
                {blessingHistoryLoading ? (
                  <TableRowSkeleton className="h-20" />
                ) : (
                  <>
                    {rows.map((item) => (
                      <TableHistoryOfBlessingContent key={item?.id} {...item} />
                    ))}
                  </>
                )}
              </>
            ) : (
              <TableRowEmpty cellClassName="p-0">
                <NoResultsDisplay />
              </TableRowEmpty>
            )}
          </TableBody>
        </Table>
      </div>
      <MainPagination
        currentPage={currPage}
        total={total}
        handlePageChange={handleChangePage}
      />
    </>
  );
};

export default TableHistoryOfBlessing;
