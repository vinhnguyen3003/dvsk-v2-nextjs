"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import { Skeleton } from "@/components/ui/Skeleton";
import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_PAGE_SIZE_MOBILE,
} from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import MobileTableRubyConversionHistoryContent from "./MobileTableRubyConversionHistoryContent";

const MobileTableRubyConversionHistory = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
  // Redux
  const depositRubyHistoryRows = useAppSelector(
    (state) => state.profile.depositRubyHistory.rows,
  );
  const depositRubyHistoryTotal = useAppSelector(
    (state) => state.profile.depositRubyHistory.total,
  );
  const depositRubyHistoryLoading = useAppSelector(
    (state) => state.profile.depositRubyHistoryLoading,
  );

  const handleChangePage = (value: number) => {
    setCurrPage(value);
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE_MOBILE;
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
      <div className="mt-4 flex h-full flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white p-4 shadow-xl shadow-[#FDD23933]">
        {!depositRubyHistoryLoading ? (
          <div>
            {depositRubyHistoryRows.length > 0 ? (
              <div>
                {depositRubyHistoryRows.map((item, index) => (
                  <div key={item.id}>
                    {index !== 0 && (
                      <div className="mb-6 mt-4 flex justify-center">
                        <hr className="m-0 h-px w-[90%] border-b border-solid border-gray-200" />
                      </div>
                    )}
                    <MobileTableRubyConversionHistoryContent
                      key={item.id}
                      {...item}
                    />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center text-red-600">Không có dữ liệu</div>
            )}
          </div>
        ) : (
          <Skeleton className="h-20 w-full rounded-xl bg-slate-100" />
        )}
      </div>
      <div className="mt-4 flex items-center justify-center">
        <MainPagination
          currentPage={currPage}
          total={depositRubyHistoryTotal}
          handlePageChange={handleChangePage}
        />
      </div>
    </div>
  );
};

export default MobileTableRubyConversionHistory;
