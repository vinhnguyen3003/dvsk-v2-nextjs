"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import TableRowEmpty from "@/components/commons/TableRowEmpty";
import TableRowSkeleton from "@/components/commons/TableRowSkeleton";
import { Table, TableBody } from "@/components/ui/Table";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import NoResultsDisplay from "../../commons/NoResultsDisplay";
import TableBranchManagementContent from "./TableBranchManagementContent";
import TableBranchManagementHeader from "./TableBranchManagementHeader";

export const dumbData = [
  {
    floorName: "F1",
    totalMembers: 10,
    totalBranchSpent: 1000,
  },
  {
    floorName: "F2",
    totalMembers: 5,
    totalBranchSpent: 2000,
    upperFloor: { walletAddress: "0x1234567890", totalBranchSpent: 1000 },
  },
  {
    floorName: "F3",
    totalMembers: 3,
    totalBranchSpent: 1200,
    upperFloor: { walletAddress: "0x1234567890", totalBranchSpent: 1000 },
  },
  {
    floorName: "F4",
    totalMembers: 10,
    totalBranchSpent: 5000,
    upperFloor: { walletAddress: "0x1234567890", totalBranchSpent: 1000 },
  },
  {
    floorName: "F5",
    totalMembers: 10,
    totalBranchSpent: 1000,
    upperFloor: { walletAddress: "0x1234567890", totalBranchSpent: 1000 },
  },
];

const TableBranchManagement = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [currPage, setCurrPage] = useState<number>(1);

  // Redux
  const total = useAppSelector(
    (state) => state.profile.branchManagement.f1BranchData?.length || 0,
  );
  const branchManagementLoading = useAppSelector(
    (state) => state.profile.branchManagementLoading,
  );

  const handleChangePage = useCallback(
    (value: number) => {
      setCurrPage(value);
      const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
      // Update URL immediately
      const params = new URLSearchParams(window.location.search);

      params.set("offset", newOffset.toString());

      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [searchParams, router],
  );

  useEffect(() => {
    if (!searchParams) return;
    const offset = searchParams.get("offset");
    setCurrPage(offset ? Number(offset) / DEFAULT_PAGE_SIZE + 1 : 1);
  }, [searchParams]);

  return (
    <div>
      <Table className="mt-4 h-auto w-full border-collapse text-center text-base">
        <TableBranchManagementHeader />
        <TableBody className="bg-[#F4F4ED]">
          {branchManagementLoading ? (
            <TableRowSkeleton className="h-20 bg-gray-200" />
          ) : (
            <>
              {dumbData?.length ? (
                dumbData?.map((item) => (
                  <TableBranchManagementContent
                    key={item.floorName}
                    {...item}
                  />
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
