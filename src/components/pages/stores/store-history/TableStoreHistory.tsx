"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import { Table, TableBody } from "@/components/ui/Table";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { PackageName } from "@/types/store";
import TableStoreHistoryBody from "./TableStoreHistoryBody";
import TableStoreHistoryHeader from "./TableStoreHistoryHeader";
import NoResultsDisplay from "../../commons/NoResultsDisplay";
import TableRowEmpty from "@/components/commons/TableRowEmpty";
import TableRowSkeleton from "@/components/commons/TableRowSkeleton";

const TableStoreHistory = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const packageName = searchParams.get("package") || PackageName.MerchantCard;
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
  // Redux
  const rows = useAppSelector((state) => {
    if (packageName === PackageName.Chest) {
      return state.store.chestPurchaseHistory.rows;
    }
    if (packageName === PackageName.LuckyChest) {
      return state.store.luckyChestPurchaseHistory.rows;
    }
    return state.store.buyPackageHistory.rows;
  });
  const total = useAppSelector((state) => {
    if (packageName === PackageName.Chest) {
      return state.store.chestPurchaseHistory.total;
    }
    if (packageName === PackageName.LuckyChest) {
      return state.store.luckyChestPurchaseHistory.total;
    }
    return state.store.buyPackageHistory.total;
  });
  const fetchPurchaseHistoryLoading = useAppSelector(
    (state) => state.store.fetchPurchaseHistoryLoading,
  );

  const handleChangePage = (value: number) => {
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
    router.push(`${pathname}?offset=${newOffset}`, { scroll: false });
    setCurrPage(value);
  };

  useEffect(() => {
    const offset = searchParams.get("offset");
    if (offset) {
      setCurrPage(Number(offset) / DEFAULT_PAGE_SIZE + 1);
    }
  }, [searchParams]);

  return (
    <div>
      <Table className="w-full border-collapse text-center text-base">
        <TableStoreHistoryHeader packageName={packageName} />
        <TableBody>
          {fetchPurchaseHistoryLoading ? (
            <TableRowSkeleton className="h-20" />
          ) : (
            <>
              {rows?.length > 0 ? (
                rows.map((item) => (
                  <TableStoreHistoryBody
                    key={item.id}
                    packageName={packageName as PackageName}
                    data={item}
                  />
                ))
              ) : (
                <TableRowEmpty cellClassName="m-0 p-0">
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
          total={total}
          handlePageChange={handleChangePage}
        />
      </div>
    </div>
  );
};

export default TableStoreHistory;
