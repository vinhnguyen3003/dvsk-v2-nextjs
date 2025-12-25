"use client";

import { useRouter } from "next/navigation";
import { MousePointer2 } from "lucide-react";
import { cn } from "@/utils";

const BackToButton = ({
  label = "Trở về",
  className,
  redirecLink,
}: {
  label?: string;
  className?: string;
  redirecLink?: string;
}) => {
  const router = useRouter();

  const handleBackPage = () => {
    if (redirecLink) {
      router.push(redirecLink);
      return;
    }
    router.back();
  };

  return (
    <div
      onClick={handleBackPage}
      className={cn(
        "absolute left-4 top-1/3 z-20 -translate-y-1/2 cursor-pointer items-center gap-1 hover:opacity-80 sm:inline-flex lg:top-1/2",
        className,
      )}
    >
      <MousePointer2 className="h-7 w-7 rotate-[-45deg] fill-[#D39400] text-[#D39400] md:h-9 md:w-9" />
      <span className="hidden text-2xl font-semibold text-[#D39400] md:block">
        {label}
      </span>
    </div>
  );
};

export default BackToButton;
