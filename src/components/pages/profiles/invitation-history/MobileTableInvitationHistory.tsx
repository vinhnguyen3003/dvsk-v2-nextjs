"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import MobileTableInvitationHistoryContent from "./MobileTableInvitationHistoryContent";
import NoResultsDisplay from "../../commons/NoResultsDisplay";

const MobileTableInvitationHistory = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
  const rows = useAppSelector((state) => state.profile.invitationHistory.rows);
  const total = useAppSelector(
    (state) => state.profile.invitationHistory.total,
  );
  const invitationHistoryLoading = useAppSelector(
    (state) => state.profile.invitationHistoryLoading,
  );

  const handleChangePage = (value: number) => {
    setCurrPage(value);
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
    router.push(`${pathname}?offset=${newOffset}`, { scroll: false });
  };

  const renderHistoryItems = () => {
    if (invitationHistoryLoading) {
      return <Skeleton className="h-20 w-full rounded-xl bg-slate-100" />;
    }

    if (rows.length === 0) {
      return <NoResultsDisplay />;
    }

    return (
      <div>
        {rows.map((item, index) => (
          <div key={item.userId}>
            {index !== 0 && (
              <div className="mb-6 mt-4 flex justify-center">
                <hr className="m-0 h-px w-[90%] bg-gray-200" />
              </div>
            )}
            <MobileTableInvitationHistoryContent {...item} />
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
      <div className="mt-4 flex flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white p-4 shadow-xl shadow-[#FDD23933]">
        {renderHistoryItems()}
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

export default MobileTableInvitationHistory;
