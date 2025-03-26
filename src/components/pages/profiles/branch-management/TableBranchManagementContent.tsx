"use client";

import { useRouter, useSearchParams } from "next/navigation";

import { TableCell, TableRow } from "@/components/ui/Table";
import { IBranchData } from "@/types/profile";
import { cn } from "@/utils";
import { getStyleByFloor } from "@/utils/branch-management";
import { formatCommaAndDotForBalance } from "@/utils/format";

const TableBranchManagementContent = ({
  totalBranchSpent,
  totalMembers,
  floorName,
}: Partial<IBranchData>) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const totalBranchSpentFormatted = formatCommaAndDotForBalance(
    totalBranchSpent || 0,
  );

  const handleViewDetailFloor = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("currentFloor", floorName || "");

    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return (
    <TableRow className="border-b hover:bg-[#D9DFE0]">
      <TableCell className="p-4 text-lg">
        <div
          className={cn(
            "inline-block rounded border-2 border-solid px-4 py-2",
            getStyleByFloor(floorName || ""),
          )}
        >
          Tổng số {floorName}
        </div>
      </TableCell>
      <TableCell className="p-4 text-lg">{totalMembers}</TableCell>
      <TableCell className="p-4 text-lg">{totalBranchSpentFormatted}</TableCell>
      <TableCell
        onClick={handleViewDetailFloor}
        className="inline-block cursor-pointer p-4 text-lg underline hover:text-[#0d49aa]"
      >
        Xem
      </TableCell>
    </TableRow>
  );
};

export default TableBranchManagementContent;
