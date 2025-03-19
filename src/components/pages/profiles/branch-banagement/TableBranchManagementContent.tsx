"use client";

import { useAccount } from "wagmi";
import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { TableCell, TableRow } from "@/components/ui/Table";
import { IBranchData } from "@/types/profile";
import { formatCommaAndDotForBalance, formatTrxId } from "@/utils/format";

const TableBranchManagementContent = ({
  totalBranchSpent,
  userId,
}: IBranchData) => {
  const { address } = useAccount();
  const router = useRouter();
  const searchParams = useSearchParams();
  const upperBranch = searchParams.get("upper")
    ? searchParams.get("upper")?.split(",").filter(Boolean) || []
    : [];
  const currentBranch = searchParams.get("current") || "";

  const totalBranchSpentFormatted =
    formatCommaAndDotForBalance(totalBranchSpent);
  const userIdFormatted = formatTrxId(userId);

  const floor = useMemo(() => {
    return upperBranch.length;
  }, [upperBranch]);

  const handleViewDownFloor = () => {
    // Update URL immediately
    const params = new URLSearchParams(window.location.search);

    const newUpperBranch = [...upperBranch];
    if (currentBranch) {
      newUpperBranch.push(currentBranch);
    } else if (address) {
      newUpperBranch.push(address);
    }

    if (newUpperBranch.length > 0) {
      params.set("upper", newUpperBranch.join(","));
    } else {
      params.delete("upper");
    }

    params.set("current", userId);
    params.set("offset", "0");

    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return (
    <TableRow className="border-b hover:bg-blue-50">
      <TableCell className="p-4 text-lg">
        <div className="inline-block h-[37px] w-[50px] rounded border-2 border-solid border-[#68B684] bg-[#E1F0E6] text-[#55966C]">
          F{floor + 1}
        </div>
      </TableCell>
      <TableCell className="p-4 text-lg">{userIdFormatted}</TableCell>
      <TableCell className="p-4 text-lg">{totalBranchSpentFormatted}</TableCell>
      <TableCell
        onClick={handleViewDownFloor}
        className="inline-block cursor-pointer p-4 text-lg underline hover:text-[#0d49aa]"
      >
        Xem
      </TableCell>
    </TableRow>
  );
};

export default TableBranchManagementContent;
