"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

import MainPagination from "@/components/commons/Pagination";
import { DEFAULT_PAGE_SIZE } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import {
  IBuyPackagesHistoryResponse,
  IChestPurchaseHistoryResponse,
  ILuckyChestPurchaseHistoryResponse,
  PackageName,
} from "@/types/store";
import NoResultsDisplay from "../../commons/NoResultsDisplay";
import StoreItemMobileMerchant from "./table-business-card/StoreItemMobileMerchant";
import StoreItemMobileChest from "./table-chest/StoreItemMobileChest";
import StoreItemMilitary from "./table-military-card/StoreItemMobileMilitary";
import LoadingTable from "@/components/commons/LoadingTable";
import MobileLuckyChestHistoryItem from "./lucky-chest/MobileLuckyChestHistoryItem";

const MobileTableStoreHistory = () => {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const packageName = searchParams.get("package") || PackageName.MerchantCard;
  // Local state
  const [currPage, setCurrPage] = useState<number>(1);
  // Redux
  const rows = useAppSelector((state) => {
    if (packageName === PackageName.Chest) {
      return state.store.chestPurchaseHistory.rows;
    }
    if (packageName === PackageName.LuckyChest) {
      return state.store.luckyChestPurchaseHistory.rows;
    }
    return state.store.buyPackageHistory.rows;
  });
  const total = useAppSelector((state) => {
    if (packageName === PackageName.Chest) {
      return state.store.chestPurchaseHistory.total;
    }
    if (packageName === PackageName.LuckyChest) {
      return state.store.luckyChestPurchaseHistory.total;
    }
    return state.store.buyPackageHistory.total;
  });
  const fetchPurchaseHistoryLoading = useAppSelector(
    (state) => state.store.fetchPurchaseHistoryLoading,
  );

  const handleChangePage = (value: number) => {
    const newOffset = (value - 1) * DEFAULT_PAGE_SIZE;
    router.push(`${pathname}?offset=${newOffset}`, { scroll: false });
    setCurrPage(value);
  };

  const getItemComponent = useCallback(
    (
      item:
        | IBuyPackagesHistoryResponse
        | IChestPurchaseHistoryResponse
        | ILuckyChestPurchaseHistoryResponse,
    ) => {
      switch (packageName) {
        case PackageName.MilitaryCard:
          return (
            <StoreItemMilitary
              key={item.id}
              item={item as IBuyPackagesHistoryResponse}
            />
          );
        case PackageName.MerchantCard:
          return (
            <StoreItemMobileMerchant
              key={item.id}
              item={item as IBuyPackagesHistoryResponse}
            />
          );
        case PackageName.Chest:
          return (
            <StoreItemMobileChest
              key={item.id}
              item={item as IChestPurchaseHistoryResponse}
            />
          );
        case PackageName.LuckyChest:
          return (
            <MobileLuckyChestHistoryItem
              key={item.id}
              item={item as ILuckyChestPurchaseHistoryResponse}
            />
          );
        default:
          return null;
      }
    },
    [packageName],
  );

  const renderHistoryItems = () => {
    if (fetchPurchaseHistoryLoading) {
      return <LoadingTable />;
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
                <hr className="m-0 h-px w-[90%] border-b border-solid border-[#D9DFE0]" />
              </div>
            )}
            {getItemComponent(item)}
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
      <div className="flex flex-col rounded-xl border-2 border-solid border-[#A2AFB1] bg-[#F4F4ED] p-4 shadow-xl shadow-[#FDD23933]">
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

export default MobileTableStoreHistory;
