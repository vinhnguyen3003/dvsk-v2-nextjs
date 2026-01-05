"use client";

import Image from "next/image";
import { useMemo } from "react";

import { TableHeader, TableRow, TableHead } from "@/components/ui/Table";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { PackageName } from "@/types/store";
import { genTableHeaderData } from "@/utils/store";
import { cn } from "@/utils";

const TableStoreHistoryHeader = ({ packageName }: { packageName: string }) => {
  const headerItems = useMemo(() => {
    switch (packageName) {
      case PackageName.MilitaryCard:
        return genTableHeaderData(PackageName.MilitaryCard);
      case PackageName.MerchantCard:
        return genTableHeaderData(PackageName.MerchantCard);
      case PackageName.Chest:
        return genTableHeaderData(PackageName.Chest);
      case PackageName.LuckyChest:
        return genTableHeaderData(PackageName.LuckyChest);
      default:
        return [];
    }
  }, [packageName]);

  return (
    <TableHeader className="bg-[#E7EBEB]">
      <TableRow>
        {headerItems.map((header, index) => (
          <TableHead
            key={index}
            className={cn(
              "p-2 text-center text-sm font-bold text-[#0D49AA] md:p-4 md:text-lg",
              header.className,
            )}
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
