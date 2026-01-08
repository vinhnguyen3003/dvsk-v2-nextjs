"use client";

import LoadingTable from "@/components/commons/LoadingTable";
import MainPagination from "@/components/commons/Pagination";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import useQueryParams from "@/hooks/useQueryParams";
import { useEffect, useMemo, useState } from "react";
import NoResultsDisplay from "../../commons/NoResultsDisplay";
import MobileTableInvitationHistoryContent from "./MobileTableInvitationHistoryContent";

const MobileTableInvitationHistory = () => {
  const { queryParams, setQuery } = useQueryParams();
  const [currPage, setCurrPage] = useState<number>(1);

  const rows = useAppSelector((state) => state.profile.invitationHistory.rows);
  const total = useAppSelector(
    (state) => state.profile.invitationHistory.total,
  );
  const invitationHistoryLoading = useAppSelector(
    (state) => state.profile.invitationHistoryLoading,
  );

  const handleChangePage = (value: number) => {
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
    setQuery("offset", String(newOffset));
    setCurrPage(value);
  };

  const renderHistoryItems = useMemo(() => {
    if (invitationHistoryLoading) {
      return <LoadingTable />;
    }

    if (rows.length === 0) {
      return <NoResultsDisplay />;
    }

    return (
      <div>
        {rows.map((item, index) => (
          <div key={item.username}>
            {index !== 0 && (
              <div className="my-4 flex justify-center">
                <hr className="m-0 h-px w-[90%] border-b border-solid border-[#D9DFE0]" />
              </div>
            )}
            <MobileTableInvitationHistoryContent {...item} />
          </div>
        ))}
      </div>
    );
  }, [rows, invitationHistoryLoading]);

  useEffect(() => {
    const offset = Number(queryParams.get("offset")) || 0;
    const newPage = Math.max(1, Math.floor(offset / DEFAULT_PAGE_SIZE) + 1);
    setCurrPage(newPage);
  }, [queryParams]);

  return (
    <div>
      <div className="flex flex-col rounded-xl border-2 border-[#A2AFB1] bg-[#F4F4ED] p-4 shadow-lg">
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
