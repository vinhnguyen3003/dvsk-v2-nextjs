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
          "whitespace-nowrap py-2 text-grayBase text-base lg:text-xl font-medium ",
          pathname?.includes(data.link)
            ? "bg-gradient-to-r from-[#E5BA54] to-[#F6DFA9] inline-block text-transparent bg-clip-text font-bold"
            : "hover:text-[#D39400] transition-all",
        )}
      >
        {data.label}
      </Link>
    </li>
  );
};

export default DesktopHeaderNavbarItem;
