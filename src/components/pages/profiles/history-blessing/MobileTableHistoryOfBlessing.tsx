"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import MobileTableHistoryOfBlessingContent from "./MobileTableHistoryOfBlessingContent";
import NoResultsDisplay from "../../commons/NoResultsDisplay";

const MobileTableHistoryOfBlessing = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();

  // Local state
  const [currPage, setCurrPage] = useState<number>(1);

  // Redux selectors
  const rows = useAppSelector((state) => state.profile.blessingHistory.rows);
  const total = useAppSelector((state) => state.profile.blessingHistory.total);
  const blessingHistoryLoading = useAppSelector(
    (state) => state.profile.blessingHistoryLoading,
  );

  // Handle pagination
  const handleChangePage = (value: number) => {
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
    router.push(`${pathname}?offset=${newOffset}`, { scroll: true });
    setCurrPage(value);
  };

  // Sync page with URL params
  useEffect(() => {
    const offset = searchParams.get("offset");
    if (offset) {
      setCurrPage(Number(offset) / DEFAULT_PAGE_SIZE + 1);
    }
  }, [searchParams]);

  // Render history items
  const renderHistoryItems = () => {
    if (blessingHistoryLoading) {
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
                <hr className="m-0 h-px w-[90%] border-b border-solid border-gray-200" />
              </div>
            )}
            <MobileTableHistoryOfBlessingContent {...item} />
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <div className="my-4 flex flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white shadow-xl shadow-[#FDD23933]">
        {renderHistoryItems()}
      </div>

      <MainPagination
        currentPage={currPage}
        total={total}
        handlePageChange={handleChangePage}
      />
    </div>
  );
};

export default MobileTableHistoryOfBlessing;
