"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import TableRowEmpty from "@/components/commons/TableRowEmpty";
import TableRowSkeleton from "@/components/commons/TableRowSkeleton";
import { Table, TableBody } from "@/components/ui/Table";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { IDailyBlessingHistoryResponse } from "@/types/profile";
import TableHistoryOfBlessingContent from "./TableHistoryOfBlessingContent";
import TableHistoryOfBlessingHeader from "./TableHistoryOfBlessingHeader";

const TableHistoryOfBlessing = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  // Local state
  const [total, setTotal] = useState(0);
  const [currPage, setCurrPage] = useState<number>(1);
  const [historyList, setHistoryList] = useState<
    Array<IDailyBlessingHistoryResponse>
  >([]);
  // Redux
  const blessingHistory = useAppSelector(
    (state) => state.profile.blessingHistory,
  );
  const blessingHistoryLoading = useAppSelector(
    (state) => state.profile.blessingHistoryLoading,
  );

  const handleChangePage = (value: number) => {
    setCurrPage(value);
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
    router.push(`${pathname}?offset=${newOffset}`, { scroll: false });
  };

  useEffect(() => {
    const offset = searchParams.get("offset");
    if (offset) {
      setCurrPage(Number(offset) / DEFAULT_PAGE_SIZE + 1);
    }
  }, [currPage, searchParams]);

  useEffect(() => {
    setHistoryList(blessingHistory.rows);
    setTotal(blessingHistory.total);
  }, [blessingHistory]);

  return (
    <>
      <div className="my-4 w-full">
        <Table className="w-full border-collapse text-center text-base">
          <TableHistoryOfBlessingHeader />
          <TableBody className="bg-white">
            {blessingHistoryLoading ? (
              <TableRowSkeleton className="h-20" />
            ) : (
              <>
                {historyList?.length > 0 ? (
                  historyList.map((item) => (
                    <TableHistoryOfBlessingContent
                      key={item?.id}
                      {...item}
                      loading={blessingHistoryLoading}
                    />
                  ))
                ) : (
                  <TableRowEmpty />
                )}
              </>
            )}
          </TableBody>
        </Table>
      </div>
      <MainPagination
        currentPage={currPage}
        total={total}
        handlePageChange={(value) => handleChangePage(value)}
      />
    </>
  );
};

export default TableHistoryOfBlessing;
