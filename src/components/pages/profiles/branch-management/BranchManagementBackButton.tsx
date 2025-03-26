"use client";

import { MousePointer2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";

const BranchManagementBackButton = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const upperBranch = searchParams.get("upper")
    ? searchParams.get("upper")?.split(",").filter(Boolean) || []
    : [];

  const floor = useMemo(() => {
    return upperBranch.length;
  }, [upperBranch]);

  const handleBack = () => {
    if (!upperBranch.length) {
      router.replace("/profile", { scroll: false });
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    if (upperBranch.length === 1) {
      params.set("current", upperBranch[0]);
      params.set("offset", "0");
      params.delete("upper");
      router.push(`?${params.toString()}`, { scroll: false });
      return;
    }

    const newUpper = upperBranch.slice(0, -1);
    const newCurrent = upperBranch[upperBranch.length - 1];

    if (newUpper.length === 0) {
      params.delete("upper");
    } else {
      params.set("upper", newUpper.join(","));
    }

    params.set("current", newCurrent);
    params.set("offset", "0");

    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <div
      className="absolute left-0 z-20 flex cursor-pointer items-center gap-1 pl-4 pt-4 hover:opacity-80 max-[640px]:top-12 md:!left-12"
      onClick={handleBack}
    >
      <MousePointer2 className="h-6 w-6 rotate-[-45deg] fill-[#D39400] text-[#D39400] md:!h-9 md:!w-9" />
      <span className="font-semibold text-[#D39400] md:!block md:text-xl">
        Trở về {floor > 0 && `F${floor - 1}`}
      </span>
    </div>
  );
};

export default BranchManagementBackButton;
