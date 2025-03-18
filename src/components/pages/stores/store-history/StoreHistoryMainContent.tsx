"use client";

import { useState, useMemo } from "react";
import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import FilterTimeDropdown from "./features/FilterTimeDropdown";
import FilterByStatus from "./features/FilterByStatus";
import FilterByName from "./features/FilterByName";
import FilterByStatusChest from "./features/FilterByStatusChest";
import { useAppSelector } from "@/hooks/store";
import TableStoreHistory from "./TableStoreHistory";
import MobileTableStoreHistory from "./MobileTableStoreHistory";
import { PackageName } from "@/types/store";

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
      if (filterBy.status) {
        filteredRows = chestPurchaseHistory.rows.filter(
          (item) => item.openStatus === filterBy.status,
        );
      } else {
        console.log("No filter applied, using all rows:", filteredRows);
      }
      return {
        ...chestPurchaseHistory,
        rows: filteredRows,
        total: filteredRows.length,
      };
    }
    return buyPackagesHistory;
  }, [
    selectedPackage,
    buyPackagesHistory,
    chestPurchaseHistory,
    filterBy.status,
  ]);

  return (
    <div className="main-content-min-height relative z-10 px-4 py-[80px] xl:px-6">
      <div className="relative mb-16 flex items-center justify-center">
        <BackToBtn path="/store" />
        <TitleTag>LỊCH SỬ CỬA HÀNG</TitleTag>
      </div>

      <div className="container">
        <div className="mb-4 flex flex-col gap-2 md:!flex-row md:!gap-4">
          <FilterTimeDropdown className="md:!w-fit" />
          <div className="flex w-full flex-row justify-between">
            <FilterByStatus className="w-1/2" />
            <FilterByName
              onValueChange={handleFilterChange}
              className="ml-4 w-1/2"
            />
          </div>
          {selectedPackage === PackageName.Chest && <FilterByStatusChest />}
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
