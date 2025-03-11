"use client";

import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import { useAppSelector } from "@/hooks/store";
import { IDailyBlessingHistoryResponse } from "@/types/profile";
import MobileTableHistoryOfBlessingContent from "./MobileTableHistoryOfBlessingContent";

const MobileTableHistoryOfBlessing = () => {
  // Local state
  const [total, setTotal] = useState(0);
  const [currPage, setCurrPage] = useState<number>(1);
  const [historyList, setHistoryList] = useState<
    Array<IDailyBlessingHistoryResponse>
  >([]);
  const blessingHistory = useAppSelector(
    (state) => state.profile.blessingHistory,
  );
  const blessingHistoryLoading = useAppSelector(
    (state) => state.profile.blessingHistoryLoading,
  );

  const handleChangePage = (value: number) => {
    setCurrPage(value);
  };

  useEffect(() => {
    setHistoryList(blessingHistory.rows);
    setTotal(blessingHistory.total);
  }, [blessingHistory]);

  return (
    <div>
      <div className="mt-4 flex flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white p-4 shadow-xl shadow-[#FDD23933]">
        {blessingHistoryLoading ? (
          <Skeleton className="h-[400px] w-full rounded-xl bg-slate-100" />
        ) : (
          <div>
            <MobileTableHistoryOfBlessingContent historyList={historyList} />
          </div>
        )}
      </div>

      <MainPagination
        currentPage={currPage}
        total={total}
        handlePageChange={(value) => handleChangePage(value)}
      />
    </div>
  );
};

export default MobileTableHistoryOfBlessing;
