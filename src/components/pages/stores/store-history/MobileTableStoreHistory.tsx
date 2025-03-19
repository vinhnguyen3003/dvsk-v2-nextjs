"use client";

import { useEffect, useState } from "react";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { IDefaultTableResponse } from "@/types/common";
import {
  IBuyPackagesHistoryResponse,
  IChestPurchaseHistoryResponse,
  PackageName,
} from "@/types/store";
import MainPagination from "@/components/commons/Pagination";
import StoreItemMilitary from "./table-military-card/StoreItemMobileMilitary";
import StoreItemMobileMerchan from "./table-business-card/StoreItemMobileMerchan";
import StoreItemMobileChest from "./table-chest/StoreItemMobileChest";

interface MobileTableStoreHistoryProps
  extends IDefaultTableResponse<
    IBuyPackagesHistoryResponse | IChestPurchaseHistoryResponse
  > {
  packageName: PackageName;
}

const MobileTableStoreHistory = ({
  rows,
  limit,
  total,
  offset,
  packageName,
}: MobileTableStoreHistoryProps) => {
  const [currentItems, setCurrentItems] = useState<
    (IBuyPackagesHistoryResponse | IChestPurchaseHistoryResponse)[]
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

    router.push(`${pathname}?${params.toString()}`);
  }, [currentPage, limit, pathname, router, searchParams]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const getItemComponent = (
    item: IBuyPackagesHistoryResponse | IChestPurchaseHistoryResponse,
    index: number,
  ) => {
    switch (packageName) {
      case PackageName.MilitaryCard:
        return (
          <StoreItemMilitary
            key={item.id}
            item={item as IBuyPackagesHistoryResponse}
            index={index}
          />
        );
      case PackageName.MerchantCard:
        return (
          <StoreItemMobileMerchan
            key={item.id}
            item={item as IBuyPackagesHistoryResponse}
            index={index}
          />
        );
      case PackageName.Chest:
        return (
          <StoreItemMobileChest
            key={item.id}
            item={item as IChestPurchaseHistoryResponse}
            index={index}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="mt-4 flex flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white p-4 shadow-xl shadow-[#FDD23933]">
        {currentItems?.length === 0 ? (
          <div className="text-center text-red-600">Chờ cập nhật</div>
        ) : (
          currentItems?.map((item, index) => getItemComponent(item, index))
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

export default MobileTableStoreHistory;
