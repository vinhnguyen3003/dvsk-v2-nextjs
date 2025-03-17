"use client";

import { MousePointer2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

const BranchManagementBackButton = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const upper = searchParams.get("upper")?.split(",") || [];

  const handleBack = () => {
    if (!upper.length) {
      router.push("/profile", { scroll: false });
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    if (upper.length === 1) {
      params.set("current", upper[0]);
      params.set("offset", "0");
      params.delete("upper");
      router.push(`?${params.toString()}`, { scroll: false });
      return;
    }

    const newUpper = upper.slice(0, -1);
    const newCurrent = upper[upper.length - 1];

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
      className="absolute left-0 z-20 cursor-pointer items-center gap-1 pl-4 pt-4 hover:opacity-80 md:!left-12 lg:flex"
      onClick={handleBack}
    >
      <MousePointer2 className="h-6 w-6 rotate-[-45deg] fill-[#D39400] text-[#D39400] md:!h-9 md:!w-9" />
      <span className="hidden text-xl font-semibold text-[#D39400] md:!block">
        Trở về
      </span>
    </div>
  );
};

export default BranchManagementBackButton;
