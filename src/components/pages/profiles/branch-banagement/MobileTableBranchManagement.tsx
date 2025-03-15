"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import MobileTableBranchManagementContent from "./MobileTableBranchManagementContent";
import NoResultsDisplay from "../../commons/NoResultsDisplay";

const MobileTableBranchManagement = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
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

  // Render items
  const renderItems = () => {
    if (branchManagementLoading) {
      return <Skeleton className="h-20 w-full rounded-xl bg-[#F4F4ED]" />;
    }

    if (rows.length === 0) {
      return <NoResultsDisplay />;
    }

    return (
      <div>
        {rows.map((item, index) => (
          <div key={item.id}>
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

  useEffect(() => {
    const offset = searchParams.get("offset");
    if (offset) {
      setCurrPage(Number(offset) / DEFAULT_PAGE_SIZE + 1);
    }
  }, [searchParams]);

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
