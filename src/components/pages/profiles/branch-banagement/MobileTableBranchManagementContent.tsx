"use client";

import Image from "next/image";
import { useAccount } from "wagmi";
import { useMemo } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { IBranchData } from "@/types/profile";
import { formatCommaAndDotForBalance, formatTrxId } from "@/utils/format";

const MobileTableBranchManagementContent = ({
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
  const userIdFormatted = formatTrxId(userId, 4);

  const floor = useMemo(() => {
    if (!upperBranch?.length) return 0;
    if (upperBranch.length === 1 && upperBranch[0] === "") return 0;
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
    <div className="my-2 font-garamond font-semibold">
      <div className="flex w-full items-center justify-between">
        <div className="flex flex-col items-center justify-center">
          <span className="rounded border-2 border-solid border-[#68B684] bg-[#E1F0E6] px-2 py-0.5 text-[#55966C]">
            F{floor + 1}
          </span>
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-[#0D49AA]">ID cấp dưới</span>
          <span className="text-sm">{userIdFormatted}</span>
        </div>
        <div className="flex flex-col justify-center">
          <div className="inline-flex items-center gap-1 text-[#0D49AA]">
            <span className="whitespace-nowrap">Hoa Hồng</span>
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
              alt="icon"
              width={12}
              height={12}
            />
          </div>
          <span className="text-sm">{totalBranchSpentFormatted}</span>
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-[#0D49AA]">Xem chi tiết</span>
          <span
            onClick={handleViewDownFloor}
            className="cursor-pointer text-end underline"
          >
            Xem
          </span>
        </div>
      </div>
    </div>
  );
};

export default MobileTableBranchManagementContent;
