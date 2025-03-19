"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import MobileTableBranchManagementContent from "./MobileTableBranchManagementContent";
import NoResultsDisplay from "../../commons/NoResultsDisplay";

const MobileTableBranchManagement = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);

  // Redux
  const f1BranchData = useAppSelector(
    (state) => state.profile.branchManagement.f1BranchData || [],
  );
  const total = useAppSelector(
    (state) => state.profile.branchManagement.f1BranchData?.length || 0,
  );
  const branchManagementLoading = useAppSelector(
    (state) => state.profile.branchManagementLoading,
  );
  const searchBranch = useAppSelector(
    (state) => state.profile.branchManagementSearchKeyword,
  );

  const rows = useMemo(() => {
    if (searchBranch) {
      return f1BranchData.filter((item) =>
        item.userId.toLowerCase().includes(searchBranch.toLowerCase()),
      );
    }
    return f1BranchData.slice(
      (currPage - 1) * DEFAULT_PAGE_SIZE,
      currPage * DEFAULT_PAGE_SIZE,
    );
  }, [f1BranchData, currPage, searchBranch]);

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

  // Render items
  const renderItems = () => {
    if (branchManagementLoading) {
      return <Skeleton className="h-20 w-full rounded-xl bg-[#F4F4ED]" />;
    }

    if (rows?.length === 0) {
      return <NoResultsDisplay />;
    }

    return (
      <div>
        {rows?.map((item, index) => (
          <div key={item.userId}>
            {index !== 0 && (
              <div className="mb-6 mt-4 flex justify-center">
                <hr className="m-0 h-px w-[90%] bg-gray-200" />
              </div>
            )}
            <MobileTableBranchManagementContent {...item} />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <div className="mt-4 flex h-full flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white p-4 shadow-xl shadow-[#FDD23933]">
        {renderItems()}
      </div>
      <div className="mt-4 flex items-center justify-center">
        <MainPagination
          currentPage={currPage}
          total={total}
          handlePageChange={handleChangePage}
        />
      </div>
    </div>
  );
};

export default MobileTableBranchManagement;
