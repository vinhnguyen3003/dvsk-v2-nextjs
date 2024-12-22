"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { MousePointer2 } from "lucide-react";
import { cn } from "@/utils";

const MobileSidebarMenuItem = ({
  data,
}: {
  data: {
    name: string;
    label: string;
    link: string;
  };
}) => {
  const pathname = usePathname();
  const isActive = pathname?.includes(data.link);

  return (
    <li
      className={cn(
        "whitespace-nowrap py-2 text-whiteBase inline-flex gap-2 items-center text-xl font-medium cursor-pointer",
        isActive
          ? "bg-gradient-to-r from-[#F4F4ED] to-[#E5BA54] text-3xl text-transparent bg-clip-text font-bold"
          : "hover:text-[#D39400] transition-all",
      )}
    >
      {isActive && (
        <MousePointer2 className="text-[#DED38B] w-6 h-6 rotate-[130deg]" />
      )}
      {data.label}
    </li>
  );
};

export default MobileSidebarMenuItem;
