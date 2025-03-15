"use client";

import { useEffect, useState, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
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

  const renderHistoryItems = useMemo(() => {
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
              <div className="my-4 flex justify-center">
                <hr className="w-full max-w-[90%] border-t border-gray-200" />
              </div>
            )}
            <MobileTableInvitationHistoryContent {...item} />
          </div>
        ))}
      </div>
    );
  }, [rows, invitationHistoryLoading]);

  useEffect(() => {
    const offset = Number(searchParams.get("offset")) || 0;
    const newPage = Math.max(1, Math.floor(offset / DEFAULT_PAGE_SIZE) + 1);
    setCurrPage(newPage);
  }, [searchParams]);

  return (
    <div>
      <div className="mt-4 flex flex-col rounded-xl border-2 border-[#A2AFB1] bg-white p-4 shadow-lg">
        {renderHistoryItems}
      </div>
      {total > DEFAULT_PAGE_SIZE && (
        <div className="mt-4 flex items-center justify-center">
          <MainPagination
            currentPage={currPage}
            total={total}
            handlePageChange={handleChangePage}
          />
        </div>
      )}
    </div>
  );
};

export default MobileTableInvitationHistory;
