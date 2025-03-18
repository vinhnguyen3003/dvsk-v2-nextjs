"use client";

import { useEffect, useState, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import MainPagination from "@/components/commons/Pagination";
import { Table, TableBody } from "@/components/ui/Table";
import { IDefaultTableResponse } from "@/types/common";
import {
  IBuyPackagesHistoryResponse,
  PackageName,
  IChestPurchaseHistoryResponse,
} from "@/types/store";
import TableStoreHistoryHeader from "./TableStoreHistoryHeader";
import TableRowEmpty from "@/components/pages/commons/TableRowEmpty";
import TableStoreHistoryBody from "./TableStoreHistoryBody";

interface TableStoreHistoryProps
  extends IDefaultTableResponse<
    IBuyPackagesHistoryResponse | IChestPurchaseHistoryResponse
  > {
  packageName: PackageName;
}

const TableStoreHistory = ({
  rows,
  limit,
  total,
  offset,
  packageName,
}: TableStoreHistoryProps) => {
  const [currentItems, setCurrentItems] = useState<
    (IBuyPackagesHistoryResponse | IChestPurchaseHistoryResponse)[]
  >([]);
  const [currentPage, setCurrentPage] = useState(1);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const totalItems = useMemo(() => total, [total]);

  useEffect(() => {
    setCurrentPage(offset ? Math.floor(offset / limit) + 1 : 1);
  }, [offset, limit]);

  useEffect(() => {
    setCurrentItems(rows?.length > 0 ? rows : []);
  }, [rows]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const newOffset = (currentPage - 1) * limit;

    if (newOffset > 0) {
      params.set("offset", newOffset.toString());
    } else {
      params.delete("offset");
    }

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, [currentPage, limit, pathname, router, searchParams]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  return (
    <div>
      <Table className="mt-4 w-full border-collapse text-center text-base">
        <TableStoreHistoryHeader packageName={packageName} />
        <TableBody className="bg-white">
          {currentItems?.length > 0 ? (
            currentItems.map((item) => (
              <TableStoreHistoryBody
                key={item.id}
                packageName={packageName}
                {...(item as
                  | IBuyPackagesHistoryResponse
                  | IChestPurchaseHistoryResponse)}
              />
            ))
          ) : (
            <TableRowEmpty />
          )}
        </TableBody>
      </Table>
      <div className="mt-4 flex justify-center">
        <MainPagination
          currentPage={currentPage}
          total={totalItems}
          pageSize={limit}
          handlePageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default TableStoreHistory;
