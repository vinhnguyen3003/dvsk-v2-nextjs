"use client";

import { MousePointer2 } from "lucide-react";
import { useRouter } from "next/navigation";

import { cn } from "@/utils";

const BackToBtn = ({
  className,
  path,
}: {
  className?: string;
  path?: string;
}) => {
  const route = useRouter();

  const handleBack = () => {
    if (path) {
      route.replace(path);
      return;
    }
    route.back();
  };

  return (
    <div
      className={cn(
        "absolute left-0 z-20 hidden cursor-pointer items-center gap-1 pl-4 pt-4 hover:opacity-80 md:!left-12 lg:flex",
        className,
      )}
      onClick={handleBack}
    >
      <MousePointer2 className="h-6 w-6 rotate-[-45deg] fill-[#D39400] text-[#D39400] md:!h-9 md:!w-9" />
      <span className="hidden text-xl font-semibold text-[#D39400] md:!block">
        Trở về
      </span>
    </div>
  );
};

export default BackToBtn;
