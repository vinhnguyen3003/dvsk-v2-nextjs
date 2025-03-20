"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/utils";
import { checkExceptionMenuPathname } from "@/utils/url";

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
  const isActive =
    pathname?.startsWith(data.link) ||
    checkExceptionMenuPathname(pathname, data.link);

  return (
    <li>
      <Link
        href={data.link}
        className={cn(
          "whitespace-nowrap py-2 text-base font-medium text-grayBase lg:text-xl",
          isActive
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
