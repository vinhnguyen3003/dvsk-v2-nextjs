"use client";

import Image from "next/image";
import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HeaderItemMilitaryTable from "./table-military-card/HeaderItemMilitaryTable";
import HeaderItemMerchantTable from "./table-business-card/HeaderItemMerchantTable";
import HeaderItemChestTable from "./table-chest/HeaderItemChestTable";
import { PackageName } from "@/types/store";

interface TableStoreHistoryHeaderProps {
  packageName: PackageName;
}

const TableStoreHistoryHeader = ({
  packageName,
}: TableStoreHistoryHeaderProps) => {
  let headerItems;

  switch (packageName) {
    case PackageName.MilitaryCard:
      headerItems = HeaderItemMilitaryTable;
      break;
    case PackageName.MerchantCard:
      headerItems = HeaderItemMerchantTable;
      break;
    case PackageName.Chest:
      headerItems = HeaderItemChestTable;
      break;
    default:
      headerItems = HeaderItemMilitaryTable; // Default to MilitaryCard
      break;
  }

  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        {headerItems.map((header, index) => (
          <TableHead
            key={index}
            className="p-2 text-center text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg"
          >
            {header.isImage ? (
              <span className="inline-flex items-center gap-1">
                {header.label}
                <Image
                  src={`${GET_STATIC_IMAGE_URL}${header.imageUrl}`}
                  alt={header.imageAlt ?? "icon"}
                  width={header.imageWidth}
                  height={header.imageHeight}
                />
              </span>
            ) : (
              header.label
            )}
          </TableHead>
        ))}
      </TableRow>
    </TableHeader>
  );
};

export default TableStoreHistoryHeader;
