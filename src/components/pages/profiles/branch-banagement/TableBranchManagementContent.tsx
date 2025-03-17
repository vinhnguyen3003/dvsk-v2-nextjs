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
  const upperBranch = searchParams.get("upper")?.split(",") || [];
  const currentBranch = searchParams.get("current") || "";

  const totalBranchSpentFormatted =
    formatCommaAndDotForBalance(totalBranchSpent);
  const userIdFormatted = formatTrxId(userId);

  const floor = useMemo(() => {
    if (!upperBranch?.length) return 0;
    if (upperBranch.length === 1 && upperBranch[0] === "") return 0;
    return upperBranch.length;
  }, [upperBranch]);

  const handleViewDownFloor = () => {
    const newUpperBranch = [...upperBranch, currentBranch || address];
    const params = new URLSearchParams(searchParams.toString());

    if (newUpperBranch.length > 0) {
      params.set("upper", newUpperBranch.join(","));
    } else {
      params.delete("upper");
    }
    params.set("current", userId);
    params.set("offset", "0");

    router.push(`?${params.toString()}`, { scroll: false });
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
        View
      </TableCell>
    </TableRow>
  );
};

export default TableBranchManagementContent;
