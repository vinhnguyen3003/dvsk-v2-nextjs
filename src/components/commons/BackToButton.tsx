"use client";

import { useRouter } from "next/navigation";
import { MousePointer2 } from "lucide-react";
import { cn } from "@/utils";

const BackToButton = ({
  label = "Trở về",
  className,
}: {
  label?: string;
  className?: string;
}) => {
  const router = useRouter();

  const handleBackPage = () => {
    router.back();
  };

  return (
    <div
      onClick={handleBackPage}
      className={cn(
        "absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 cursor-pointer items-center gap-1 p-0 hover:opacity-80 md:flex",
        className,
      )}
    >
      <MousePointer2 className="h-9 w-9 rotate-[-45deg] fill-[#D39400] text-[#D39400]" />
      <span className="text-xl font-semibold text-[#D39400]">{label}</span>
    </div>
  );
};

export default BackToButton;
