"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import {
  IBuyPackagesHistoryResponse,
  IChestPurchaseHistoryResponse,
  PackageName,
} from "@/types/store";
import StoreItemMobileMerchant from "./table-business-card/StoreItemMobileMerchant";
import StoreItemMobileChest from "./table-chest/StoreItemMobileChest";
import StoreItemMilitary from "./table-military-card/StoreItemMobileMilitary";

const MobileTableStoreHistory = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const packageName = searchParams.get("package") || PackageName.MilitaryCard;
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
  // Redux
  const rows = useAppSelector((state) => {
    if (packageName === PackageName.Chest) {
      return state.store.chestPurchaseHistory.rows;
    }
    return state.store.buyPackageHistory.rows;
  });
  const total = useAppSelector((state) => {
    if (packageName === PackageName.Chest) {
      return state.store.chestPurchaseHistory.total;
    }
    return state.store.buyPackageHistory.total;
  });

  const handleChangePage = (value: number) => {
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
    router.push(`${pathname}?offset=${newOffset}`, { scroll: false });
    setCurrPage(value);
  };

  const getItemComponent = useCallback(
    (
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
            <StoreItemMobileMerchant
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
    },
    [packageName],
  );

  useEffect(() => {
    const offset = searchParams.get("offset");
    if (offset) {
      setCurrPage(Number(offset) / DEFAULT_PAGE_SIZE + 1);
    }
  }, [searchParams]);

  return (
    <div>
      <div className="mt-4 flex flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-white p-4 shadow-xl shadow-[#FDD23933]">
        {rows?.length === 0 ? (
          <div className="text-center text-red-600">Chờ cập nhật</div>
        ) : (
          rows?.map((item, index) => getItemComponent(item, index))
        )}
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

export default MobileTableStoreHistory;
