"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import TableRowEmpty from "@/components/commons/TableRowEmpty";
import TableRowSkeleton from "@/components/commons/TableRowSkeleton";
import { Table, TableBody } from "@/components/ui/Table";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import TableBranchManagementContent from "./TableBranchManagementContent";
import TableBranchManagementHeader from "./TableBranchManagementHeader";
import NoResultsDisplay from "../../commons/NoResultsDisplay";

const TableBranchManagement = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
  // Redux
  const rows = useAppSelector((state) => state.profile.branchManagement.rows);
  const total = useAppSelector((state) => state.profile.branchManagement.total);
  const branchManagementLoading = useAppSelector(
    (state) => state.profile.branchManagementLoading,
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
  }, [searchParams]);

  return (
    <div>
      <Table className="mt-4 h-auto w-full border-collapse text-center text-base">
        <TableBranchManagementHeader />
        <TableBody className="bg-[#F4F4ED]">
          {branchManagementLoading ? (
            <TableRowSkeleton className="h-20" />
          ) : (
            <>
              {rows?.length ? (
                rows?.map((item) => (
                  <TableBranchManagementContent key={item.id} {...item} />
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
          total={total}
          handlePageChange={handleChangePage}
        />
      </div>
    </div>
  );
};

export default TableBranchManagement;
