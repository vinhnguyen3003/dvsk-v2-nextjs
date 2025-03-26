"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { IBranchData } from "@/types/profile";
import { cn } from "@/utils";
import { getStyleByFloor } from "@/utils/branch-management";
import { formatCommaAndDotForBalance } from "@/utils/format";

const MobileTableBranchManagementContent = ({
  totalBranchSpent,
  totalMembers,
  floorName,
}: Partial<IBranchData>) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const totalBranchSpentFormatted = formatCommaAndDotForBalance(
    totalBranchSpent || "",
  );

  const handleViewDetailFloor = () => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("currentFloor", floorName || "");

    router.replace(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div className="my-2 font-garamond font-semibold">
      <div className="flex w-full items-center justify-between">
        <div
          className={cn(
            "inline-block rounded border-2 border-solid px-4 py-1",
            getStyleByFloor(floorName || ""),
          )}
        >
          Tổng số {floorName}
        </div>
        <div className="flex flex-col justify-center">
          <span className="text-[#0D49AA]">Thành viên</span>
          <span className="text-end">{totalMembers}</span>
        </div>
      </div>
      <div className="flex w-full items-center justify-between">
        <div className="flex flex-col justify-center">
          <div className="inline-flex items-center gap-1 text-[#0D49AA]">
            <span className="whitespace-nowrap">Ruby</span>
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
            onClick={handleViewDetailFloor}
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
