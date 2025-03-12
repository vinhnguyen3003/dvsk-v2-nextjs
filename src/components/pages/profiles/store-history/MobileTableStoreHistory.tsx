"use client";

import { useEffect, useState } from "react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { IDefaultTableResponse } from "@/types/common";
import { IBuyPackagesHistoryResponse, PackageName } from "@/types/store";
import MainPagination from "@/components/commons/Pagination";
import StoreItemMilitary from "./table-military-card/StoreItemMobileMilitary";
import StoreItemMobileMerchan from "./table-business-card/StoreItemMobileMerchan";

interface MobileTableBuyPackagesHistoryProps
  extends IDefaultTableResponse<IBuyPackagesHistoryResponse> {
  packageName: PackageName;
}

const MobileTableBuyPackagesHistory = ({
  rows,
  limit,
  total,
  offset,
  packageName,
}: MobileTableBuyPackagesHistoryProps) => {
  const [currentItems, setCurrentItems] = useState<
    IBuyPackagesHistoryResponse[]
  >([]);
  const [currentPage, setCurrentPage] = useState(1);
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setCurrentPage(offset ? Math.floor(offset / limit) + 1 : 1);
  }, [offset, limit]);

  useEffect(() => {
    setCurrentItems(rows?.length > 0 ? rows : []);
  }, [rows]);

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    const newOffset = (currentPage - 1) * limit;

    if (newOffset > 0) {
      params.set("offset", newOffset.toString());
    } else {
      params.delete("offset");
    }

    router.push(`${pathname}?${params.toString()}`, { scroll: false });
  }, [currentPage, limit, pathname, router, searchParams]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const filteredItems = currentItems.filter(
    (item) => item.name === packageName,
  );

  return (
    <div>
      <div className="mt-4 flex flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white p-4 shadow-xl shadow-[#FDD23933]">
        {filteredItems?.length === 0 ? (
          <div className="text-center text-red-600">Chờ cập nhật</div>
        ) : (
          filteredItems?.map((item, index) => {
            const ItemComponent =
              packageName === PackageName.MilitaryCard
                ? StoreItemMilitary
                : StoreItemMobileMerchan;

            return <ItemComponent key={item.id} item={item} index={index} />;
          })
        )}
      </div>

      <div className="mt-4 flex items-center justify-center">
        <MainPagination
          currentPage={currentPage}
          total={total}
          pageSize={limit}
          handlePageChange={handlePageChange}
        />
      </div>
    </div>
  );
};

export default MobileTableBuyPackagesHistory;
