"use client";

import { useState } from "react";
import TitleTag from "@/components/commons/TitleTag";
import BackToBtn from "../../commons/BackToBtn";
import FilterTimeDropdown from "./features/FilterTimeDropdown";
import FilterByStatus from "./features/FilterByStatus";
import FilterByName from "./features/FilterByName";
import { useAppSelector } from "@/hooks/store";
import TableStoreHistory from "./TableStoreHistory";
import MobileTableStoreHistory from "./MobileTableStoreHistory";
import { PackageName } from "@/types/store";

const StoreHistoryMainContent = () => {
  const buyPackagesHistory = useAppSelector(
    (state) => state.store.buyPackageHistory,
  );
  const [selectedPackage, setSelectedPackage] = useState<PackageName>(
    PackageName.MilitaryCard, // Giá trị mặc định
  );

  const handleFilterChange = (value: PackageName) => {
    setSelectedPackage(value);
  };

  return (
    <div className="relative z-10 min-h-[1400px] px-4 py-[80px] xl:px-6">
      <div className="relative mb-16 flex items-center justify-center">
        <BackToBtn path="/store" />
        <TitleTag>LỊCH SỬ CỬA HÀNG</TitleTag>
      </div>

      <div className="container">
        <div className="mb-4 flex flex-col gap-2 md:!flex-row md:!gap-4">
          <FilterTimeDropdown className="md:!w-fit" />
          <FilterByStatus />
          <FilterByName onValueChange={handleFilterChange} />{" "}
        </div>
        <div className="hidden sm:block">
          <TableStoreHistory
            {...buyPackagesHistory}
            packageName={selectedPackage}
          />
        </div>
        <div className="block sm:hidden">
          <MobileTableStoreHistory
            {...buyPackagesHistory}
            packageName={selectedPackage}
          />
        </div>
      </div>
    </div>
  );
};

export default StoreHistoryMainContent;
