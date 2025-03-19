"use client";

import { PackageName } from "@/types/store";
import FilterTimeDropdown from "./FilterTimeDropdown";
import FilterByStatus from "./FilterByStatus";
import FilterByName from "./FilterByName";
import FilterByStatusChest from "./FilterByStatusChest";

interface DropdownStoreHistoryProps {
  selectedPackage: PackageName;
  onPackageChange: (value: PackageName) => void;
}

const DropdownStoreHistory: React.FC<DropdownStoreHistoryProps> = ({
  selectedPackage,
  onPackageChange,
}) => {
  return (
    <div className="flex flex-col gap-2 md:!flex-row md:!gap-4">
      <FilterTimeDropdown className="md:!w-fit" />
      <div className="flex w-1/3 flex-row justify-start">
        <FilterByStatus className="w-1/2" />
        <FilterByName onValueChange={onPackageChange} className="ml-4 w-1/2" />
      </div>
      {selectedPackage === PackageName.Chest && <FilterByStatusChest />}
    </div>
  );
};

export default DropdownStoreHistory;
