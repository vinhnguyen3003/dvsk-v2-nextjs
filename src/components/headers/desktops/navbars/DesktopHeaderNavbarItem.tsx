"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils";

const DesktopHeaderNavbarItem = ({
  data,
}: {
  data: {
    name: string;
    label: string;
    link: string;
  };
}) => {
  const pathname = usePathname();

  return (
    <li>
      <Link
        href={data.link}
        className={cn(
          "whitespace-nowrap py-2 text-base font-medium text-grayBase lg:text-xl",
          pathname?.startsWith(data.link)
            ? "inline-block bg-gradient-to-r from-[#E5BA54] to-[#F6DFA9] bg-clip-text font-bold text-transparent"
            : "transition-all hover:text-[#D39400]",
        )}
      >
        {data.label}
      </Link>
    </li>
  );
};

export default DesktopHeaderNavbarItem;
