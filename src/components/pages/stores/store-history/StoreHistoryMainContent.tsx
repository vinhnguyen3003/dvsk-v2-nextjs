"use client";

import { useState, useMemo } from "react";
import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import { useAppSelector } from "@/hooks/store";
import TableStoreHistory from "./TableStoreHistory";
import MobileTableStoreHistory from "./MobileTableStoreHistory";
import { PackageName } from "@/types/store";
import DropdownStoreHistory from "./features/DropdownStoreHistory";

const StoreHistoryMainContent = () => {
  const buyPackagesHistory = useAppSelector(
    (state) => state.store.buyPackageHistory,
  );
  const chestPurchaseHistory = useAppSelector(
    (state) => state.store.chestPurchaseHistory,
  );
  const filterBy = useAppSelector((state) => state.store.filterBy);
  const [selectedPackage, setSelectedPackage] = useState<PackageName>(
    PackageName.MilitaryCard,
  );

  const handleFilterChange = (value: PackageName) => {
    setSelectedPackage(value);
  };

  const selectedHistory = useMemo(() => {
    if (selectedPackage === PackageName.Chest) {
      let filteredRows = chestPurchaseHistory.rows;
      if (filterBy.openStatus) {
        // Cập nhật điều kiện lọc
        filteredRows = chestPurchaseHistory.rows.filter(
          (item) => item.openStatus === filterBy.openStatus,
        );
      }
      return {
        ...chestPurchaseHistory,
        rows: filteredRows,
        total: filteredRows.length,
      };
    }
    if (filterBy.status) {
      return {
        ...buyPackagesHistory,
        rows: buyPackagesHistory.rows.filter(
          (item) => item.status === filterBy.status,
        ),
        total: buyPackagesHistory.rows.filter(
          (item) => item.status === filterBy.status,
        ).length,
      };
    }
    return buyPackagesHistory;
  }, [
    selectedPackage,
    buyPackagesHistory,
    chestPurchaseHistory,
    filterBy.status,
    filterBy.openStatus,
  ]);

  return (
    <div className="main-content-min-height relative z-10 px-4 py-[80px] xl:px-6">
      <div className="relative mb-16 flex items-center justify-center">
        <BackToBtn path="/store" />
        <TitleTag>LỊCH SỬ CỬA HÀNG</TitleTag>
      </div>

      <div className="container">
        <div className="mb-4">
          <DropdownStoreHistory
            selectedPackage={selectedPackage}
            onPackageChange={handleFilterChange}
          />
        </div>
        <div className="hidden sm:block">
          <TableStoreHistory
            {...selectedHistory}
            packageName={selectedPackage}
          />
        </div>
        <div className="block sm:hidden">
          <MobileTableStoreHistory
            {...selectedHistory}
            packageName={selectedPackage}
          />
        </div>
      </div>
    </div>
  );
};

export default StoreHistoryMainContent;
